const path = require("path"),
  HtmlWebpackPlugin = require("html-webpack-plugin"),
  CopyWebpackPlugin = require("copy-webpack-plugin");
module.exports = {
  plugins: [
    new HtmlWebpackPlugin({
      title: "webpackplugin",
      jQuery: 'jquery',
      appMountId: 'root',
      template: path.join(__dirname,'src',  'ejs/default.ejs')
    }),
    new CopyWebpackPlugin({
      patterns: [{ from: "public/widget.xml" }],
    }),
    
  ],
  entry: "./src/index.tsx",

  output: {
    // Map Network Drive, if target is into VM. 
    // After starting the VM, check if the Network drive is able to connect.
    // Ram deployment path
   // path: "C:/IBM/install/ELM702/server/liberty/servers/clm/dropins/war/extensions/filtercomments",
    //suganya development path
    
   //path: "X:/copyview",
   path: "C:/IBM_SW/ELM703/server/liberty/servers/clm/dropins/war/extensions/connectwidget",

    // Chidambaram Deployment path.
    //path: "D:/IBM_SW/ELM702SR1/server/liberty/servers/clm/dropins/war/extensions/filtercomments",
    filename: "bundle.[contenthash].js",
   // path: path.resolve(__dirname, 'dist'), // Output to dist folder },\
    clean: true,

  },
  performance: {
    hints: false,
    maxAssetSize: 100000,
    maxEntrypointSize: 400000,
  },
  
  devtool: "source-map",
  module: {
    rules: [
      {
        test: /\.tsx$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader", 
        },

      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      {
        test: /\.(scss)$/,
        use: [{
          loader: 'style-loader', // inject CSS to page
        }, {
          loader: 'css-loader', // translates CSS into CommonJS modules
        }, {
          loader: 'postcss-loader', // Run postcss actions
          options: {
            plugins: function () { // postcss plugins, can be exported to postcss.config.js
              return [
                require('autoprefixer')
              ];
            }
          }
        }, {
          loader: 'sass-loader' // compiles Sass to CSS
        }]
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.css', '.scss', '.png', '.svg', '.jpg', '.gif'],
  },
  
};
