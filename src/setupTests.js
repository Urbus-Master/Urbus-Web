import { beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';

beforeEach(() => {
  if (!document.querySelector('.loader')) {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.style.display = 'none';
    document.body.appendChild(loader);
  }
});
