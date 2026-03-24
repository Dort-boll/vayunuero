/**
 * Puter.js Type Definitions
 */
declare global {
  interface Window {
    puter: any;
  }
}

export const puter = typeof window !== 'undefined' ? window.puter : null;

export const ai = {
  chat: async (prompt: string, options: any = {}) => {
    return await window.puter.ai.chat(prompt, options);
  },
  txt2img: async (prompt: string) => {
    return await window.puter.ai.txt2img(prompt);
  },
  img2txt: async (image: any) => {
    return await window.puter.ai.img2txt(image);
  },
  txt2speech: async (text: string) => {
    return await window.puter.ai.txt2speech(text);
  },
  speech2txt: async (audio: any) => {
    return await window.puter.ai.speech2txt(audio);
  }
};

export const kv = {
  set: async (key: string, value: any) => {
    return await window.puter.kv.set(key, JSON.stringify(value));
  },
  get: async (key: string) => {
    const val = await window.puter.kv.get(key);
    return val ? JSON.parse(val) : null;
  },
  list: async () => {
    return await window.puter.kv.list();
  }
};

export const fs = {
  write: async (path: string, content: string) => {
    return await window.puter.fs.write(path, content);
  },
  read: async (path: string) => {
    return await window.puter.fs.read(path);
  }
};
