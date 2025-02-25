const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

module.exports = {
  entry: './src/index.js', // Point d'entrée de l'application
  output: {
    path: path.resolve(__dirname, 'dist'), // Dossier de sortie
    filename: 'bundle.[contenthash].js', // Nom du fichier de sortie avec hash pour le cache busting
    publicPath: '/', // Chemin public pour les assets
    clean: true, // Nettoie le dossier de sortie avant chaque build
  },
  module: {
    rules: [
      // Règle pour les fichiers JS et JSX
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: ['babel-loader'], // Utilise babel-loader pour transpiler les fichiers JS/JSX
      },
      // Règle pour les fichiers CSS
      {
        test: /\.css$/,
        use: [
          process.env.NODE_ENV === 'production'
            ? MiniCssExtractPlugin.loader // Extrait les styles CSS dans des fichiers séparés en production
            : 'style-loader', // Injecte les styles dans le DOM en développement
          'css-loader', // Interprète les fichiers CSS
        ],
      },
      // Règle pour les fichiers d'images
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: 'asset/resource', // Utilise asset/resource pour les images
        generator: {
          filename: 'assets/images/[name].[hash][ext]', // Dossier de sortie pour les images
        },
      },
    ],
  },
  resolve: {
    extensions: ['*', '.js', '.jsx'], // Extensions de fichiers à résoudre automatiquement
    alias: {
      // Alias pour les fichiers de runtime de React
      'react/jsx-runtime': require.resolve('react/jsx-runtime'),
      'react/jsx-dev-runtime': require.resolve('react/jsx-dev-runtime'),
    },
  },
  plugins: [
    // Plugin pour générer le fichier HTML
    new HtmlWebpackPlugin({
      template: './public/index.html', // Utilise le fichier HTML comme template
      favicon: './public/favicon.ico', // Optionnel: Ajoute un favicon
    }),
    // Plugin pour extraire les styles CSS dans des fichiers séparés en production
    new MiniCssExtractPlugin({
      filename: 'styles.[contenthash].css', // Nom du fichier CSS de sortie avec hash
    }),
  ],
  devServer: {
    historyApiFallback: true, // Active le fallback pour le routage côté client
    static: {
      directory: path.resolve(__dirname, 'dist'), // Dossier statique pour le serveur de développement
    },
    hot: true, // Active le Hot Module Replacement (HMR)
    open: true, // Ouvre automatiquement le navigateur au démarrage du serveur
    compress: true, // Active la compression gzip
  },
  optimization: {
    minimizer: [
      new TerserPlugin(), // Minification du code JavaScript
      new CssMinimizerPlugin(), // Minification des fichiers CSS
    ],
  },
  performance: {
    hints: false, // Désactive les avertissements de performance pour les builds de développement
  },
};