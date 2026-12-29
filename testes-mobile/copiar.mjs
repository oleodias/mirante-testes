// Copia o index.html do Mirante para www/, sem mudar nada, e confere que a cópia é idêntica.
// No .zip da entrega ele fica na pasta de cima. No repositório de testes, só existe a cópia em www/.
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const aqui = (relativo) => fileURLToPath(new URL(relativo, import.meta.url));
const resumo = (arquivo) => createHash('sha256').update(readFileSync(arquivo)).digest('hex');
const original = aqui('../index.html');
const copia = aqui('./www/index.html');

if (existsSync(original) && readFileSync(original, 'utf8').includes('<title>Mirante')) {
  mkdirSync(aqui('./www/'), { recursive: true });
  copyFileSync(original, copia);
  if (resumo(original) !== resumo(copia)) throw new Error('A cópia em www/ ficou diferente do original.');
}
if (!existsSync(copia)) throw new Error('Não achei o index.html do Mirante, nem na pasta de cima nem em www/.');
// O Git no Windows perde a permissão de execução do gradlew, e sem ela a compilação para no GitHub.
const gradlew = aqui('./android/gradlew');
if (existsSync(gradlew)) chmodSync(gradlew, 0o755);
console.log(`www/index.html ${resumo(copia).slice(0, 12)}`);
