import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import { writeFileSync, unlinkSync } from 'fs';
import { join } from 'path';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/execute', (req, res) => {
  const { language, code } = req.body;
  const start = Date.now();

  let command = '';
  let filename = '';

  try {
    if (language === 'javascript' || language === 'typescript') {
      filename = join(process.cwd(), `tmp_${start}.js`);
      writeFileSync(filename, code);
      command = `node ${filename}`;
    } else if (language === 'python') {
      filename = join(process.cwd(), `tmp_${start}.py`);
      writeFileSync(filename, code);
      command = `python ${filename}`;
    } else if (language === 'cpp' || language === 'c') {
      const isCpp = language === 'cpp';
      filename = join(process.cwd(), `tmp_${start}.${isCpp ? 'cpp' : 'c'}`);
      const outname = join(process.cwd(), `tmp_${start}.exe`);
      writeFileSync(filename, code);
      command = `${isCpp ? 'g++' : 'gcc'} ${filename} -o ${outname} && ${outname}`;
    } else {
      return res.status(400).json({
        output: '',
        error: `Language ${language} is not supported on this local instance yet.`,
        isError: true,
      });
    }

    exec(command, { timeout: 5000 }, (error, stdout, stderr) => {
      // Cleanup files
      try {
        if (filename) unlinkSync(filename);
        if (command.includes('.exe')) unlinkSync(command.split('&& ')[1]);
      } catch (e) {}

      const timeElapsed = `${Date.now() - start}ms`;

      if (error) {
        return res.json({
          output: stdout || '',
          error: stderr || error.message,
          isError: true,
          time: timeElapsed,
        });
      }

      return res.json({
        output: stdout,
        error: stderr,
        isError: !!stderr,
        time: timeElapsed,
      });
    });
  } catch (err) {
    res.status(500).json({
      output: '',
      error: err.message,
      isError: true,
    });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Local compiler engine running on http://localhost:${PORT}`);
});
