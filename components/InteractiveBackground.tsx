'use client';

import { useEffect, useState } from 'react';
import styles from './InteractiveBackground.module.css';

const characters = ['{', '}', '</>', '=>', '0', '1', '&&', '||', ';', '[]', 'const', 'void'];

export default function InteractiveBackground() {
  const [elements, setElements] = useState<{id: number, char: string, x: number, y: number, duration: number, delay: number}[]>([]);

  useEffect(() => {
    // Gerando 40 elementos com valores fixos para evitar bugs de hidratação
    const items = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      char: characters[i % characters.length],
      x: Math.floor(Math.random() * 95),
      y: Math.floor(Math.random() * 95),
      duration: 10 + Math.random() * 20,
      delay: Math.random() * -20
    }));
    setElements(items);
  }, []);

  return (
    <div className={styles.container}>
      {elements.map((el) => (
        <span
          key={el.id}
          className={styles.char}
          style={{
            left: `${el.x}%`,
            top: `${el.y}%`,
            animationDuration: `${el.duration}s`,
            animationDelay: `${el.delay}s`,
          }}
        >
          {el.char}
        </span>
      ))}
    </div>
  );
}