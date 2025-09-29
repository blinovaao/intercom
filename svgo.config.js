export default {
  multipass: true,
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          convertPathData: {
            floatPrecision: 2,
            forceAbsolutePath: false,
            utilizeAbsolute: false,
          },
          // or disable plugins
          removeViewBox: false,
        },
      },
    },
    // enable builtin plugin not included in default preset
    'removeDimensions',
  ],
};
