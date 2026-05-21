const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const steps = [
  '1._entrada_refined_brand',
  '2._confirma_o_refined_brand',
  '3._processamento_refined_brand',
  '4._especifica_o_refined_brand',
  '5._c_digo_e_docs_refined_brand',
  '6._relat_rio_qa_refined_brand',
  '7._valida_o_humana_refined_brand_1',
  '7._valida_o_humana_refined_brand_2',
  '8._entrega_refined_brand'
];

const inputCssContent = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
    .material-symbols-outlined {
        font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    }
    .material-symbols-outlined.filled {
        font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    }
}
`;

const getTailwindConfigContent = () => `module.exports = {
  content: ["./code.html"],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "primary": "#2db998", // Unipac Green
        "primary-dark": "#1fa383",
        "primary-container": "#79f9d4",
        "on-primary-container": "#004335",
        "secondary": "#333333", // Industrial Charcoal
        "tertiary": "#4b4d4f", // Steel Gray
        "surface": "#f8f9fa", // Canvas background
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f3f4f5",
        "surface-container": "#edeeef",
        "surface-container-high": "#e7e8e9",
        "surface-container-highest": "#e1e3e4",
        "on-surface": "#191c1d",
        "on-surface-variant": "#3d4a44",
        "outline": "#6c7a74",
        "outline-variant": "#bbcac3",
        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
        "warning": "#e6a100",
        "warning-container": "#fff4d6",
        "on-warning-container": "#805b00"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "sm": "0.125rem",
        "md": "0.375rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "base": "4px",
        "xs": "4px",
        "sm": "8px",
        "md": "16px",
        "lg": "24px",
        "xl": "40px",
        "gutter": "24px",
        "margin-mobile": "16px",
        "margin-desktop": "64px"
      },
      "fontFamily": {
        "sans": ["Inter", "sans-serif"],
        "display": ["Hanken Grotesk", "sans-serif"],
        "mono": ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
`;

const getPackageJsonContent = (stepName) => `{
  "name": "unipac-ai-studio-${stepName.toLowerCase().replace(/_/g, '-')}",
  "version": "1.0.0",
  "scripts": {
    "build:css": "tailwindcss -i ./input.css -o ./style.css",
    "watch:css": "tailwindcss -i ./input.css -o ./style.css --watch"
  }
}
`;

console.log('Iniciando processamento de estilo para todas as etapas...');

steps.forEach(step => {
  const stepPath = path.join(__dirname, step);
  if (!fs.existsSync(stepPath)) {
    console.log(`[AVISO] Pasta não encontrada: ${step}`);
    return;
  }

  // 1. Criar input.css
  const inputCssPath = path.join(stepPath, 'input.css');
  if (!fs.existsSync(inputCssPath)) {
    fs.writeFileSync(inputCssPath, inputCssContent, 'utf8');
    console.log(`[CRIADO] ${step}/input.css`);
  }

  // 2. Criar tailwind.config.js
  const tailwindConfigPath = path.join(stepPath, 'tailwind.config.js');
  if (!fs.existsSync(tailwindConfigPath)) {
    fs.writeFileSync(tailwindConfigPath, getTailwindConfigContent(), 'utf8');
    console.log(`[CRIADO] ${step}/tailwind.config.js`);
  }

  // 3. Criar package.json
  const packageJsonPath = path.join(stepPath, 'package.json');
  if (!fs.existsSync(packageJsonPath)) {
    fs.writeFileSync(packageJsonPath, getPackageJsonContent(step), 'utf8');
    console.log(`[CRIADO] ${step}/package.json`);
  }

  // 4. Executar compilação Tailwind
  console.log(`[BUILD] Compilando CSS para a pasta: ${step}...`);
  try {
    execSync('npx tailwindcss -i ./input.css -o ./style.css', {
      cwd: stepPath,
      stdio: 'inherit'
    });
    console.log(`[SUCESSO] CSS compilado: ${step}/style.css`);
  } catch (error) {
    console.error(`[ERRO] Falha ao compilar CSS em ${step}:`, error.message);
  }
});

console.log('Concluído processamento de estilos de todas as etapas!');
