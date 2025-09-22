import { readdirSync, readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const controllersDir = join(__dirname, 'controllers');
const routesDir = join(__dirname, 'routes');

function checkFiles(directory) {
    try {
        const files = readdirSync(directory);
        console.log(`Checking files in ${directory}:`);
        
        files.forEach(file => {
            if (file.endsWith('.js')) {
                try {
                    const content = readFileSync(join(directory, file), 'utf8');
                    // Проверяем на дублирование имен функций
                    const functionNames = content.match(/const\s+(\w+)\s*=/g) || [];
                    const names = functionNames.map(match => match.replace('const ', '').replace(' =', ''));
                    
                    const duplicates = names.filter((name, index) => names.indexOf(name) !== index);
                    if (duplicates.length > 0) {
                        console.log(`❌ ${file}: Duplicate functions - ${duplicates.join(', ')}`);
                    } else {
                        console.log(`✅ ${file}: OK`);
                    }
                } catch (error) {
                    console.log(`❌ ${file}: ${error.message}`);
                }
            }
        });
    } catch (error) {
        console.log(`Error reading directory ${directory}:`, error.message);
    }
}

checkFiles(controllersDir);
checkFiles(routesDir);
