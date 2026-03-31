export const LANGUAGE_VERSIONS: Record<string, string> = {
  javascript: '18.15.0',
  typescript: '5.0.3',
  python: '3.10.0',
  java: '15.0.2',
  csharp: '6.12.0',
  cpp: '10.2.0',
  c: '10.2.0',
  ruby: '3.0.1',
  go: '1.16.2',
  rust: '1.68.2',
  php: '8.2.3',
};

export const LANGUAGE_MAPPING: Record<string, string> = {
  // Monaco name -> Piston API name
  javascript: 'javascript',
  typescript: 'typescript',
  python: 'python',
  java: 'java',
  csharp: 'csharp',
  cpp: 'cpp',
  c: 'c',
  ruby: 'ruby',
  go: 'go',
  rust: 'rust',
  php: 'php',
};

export const LANGUAGE_ICONS: Record<string, string> = {
  javascript: 'javascript/javascript-original.svg',
  typescript: 'typescript/typescript-original.svg',
  python: 'python/python-original.svg',
  java: 'java/java-original.svg',
  csharp: 'csharp/csharp-original.svg',
  cpp: 'cplusplus/cplusplus-original.svg',
  c: 'c/c-original.svg',
  ruby: 'ruby/ruby-original.svg',
  go: 'go/go-original.svg',
  rust: 'rust/rust-plain.svg',
  php: 'php/php-original.svg',
};

export const CODE_SNIPPETS: Record<string, string> = {
  javascript: `console.log("Hello, World!");\n`,
  typescript: `const greeting: string = "Hello, TypeScript!";\nconsole.log(greeting);\n`,
  python: `print("Hello, World!")\n`,
  java: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}\n`,
  csharp: `using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, World!");\n    }\n}\n`,
  cpp: `#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!" << std::endl;\n    return 0;\n}\n`,
  c: `#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}\n`,
  ruby: `puts "Hello, World!"\n`,
  go: `package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}\n`,
  rust: `fn main() {\n    println!("Hello, World!");\n}\n`,
  php: `<?php\n\necho "Hello, World!\\n";\n`,
};
