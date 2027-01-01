import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';
export default [...tseslint.configs.recommended,reactHooks.configs['recommended-latest'],prettier,{ignores:['dist/**','node_modules/**']}];
