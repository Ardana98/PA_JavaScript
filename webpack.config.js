const path = require('path');

module.exports = {
  // 1. Archivo de entrada
  entry: './src/main.js',
  
  // 2. Archivo de salida
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
  },
  
  // 3. Módulos y reglas (Babel)
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
    ],
  },
  
  // 4. Modo de Webpack
  mode: 'development',
};