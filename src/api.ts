import axios from 'axios';

const API_URL = 'https://ce.judge0.com/submissions';

export interface ExecuteResult {
  output: string;
  error?: string;
  isError: boolean;
  time?: string;
}

const JUDGE0_LANGUAGE_MAPPING: Record<string, number> = {
  javascript: 102, // Node 22.08
  typescript: 94,  // TS 5.0.3
  python: 100,     // Python 3.12
  java: 91,        // Java 17
  csharp: 51,      // C# Mono
  cpp: 105,        // C++ GCC 14
  c: 103,          // C GCC 14
  ruby: 72,        // Ruby
  go: 106,         // Go 1.22
  rust: 108,       // Rust 1.85
  php: 98,         // PHP 8.3
};

export const executeCode = async (
  language: string,
  _version: string,
  code: string,
  stdin: string = ''
): Promise<ExecuteResult> => {
  const language_id = JUDGE0_LANGUAGE_MAPPING[language];

  if (!language_id) {
    return {
      output: '',
      isError: true,
      error: `Language ${language} mapping not found in Judge0.`,
    };
  }

  try {
    const response = await axios.post(`${API_URL}?base64_encoded=false&wait=true`, {
      source_code: code,
      language_id: language_id,
      stdin: stdin,
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const data = response.data;
    const isError = data.status?.id !== 3; // 3 is Accepted in Judge0

    return {
      output: data.stdout || '',
      error: data.stderr || data.compile_output || (isError ? data.status?.description : ''),
      isError: isError,
      time: data.time ? `${data.time}s` : undefined,
    };
  } catch (error: any) {
    return {
      output: '',
      isError: true,
      error: error.response?.data?.error || error.message || 'Execution failed.',
    };
  }
};
