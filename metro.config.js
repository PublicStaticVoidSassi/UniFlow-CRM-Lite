const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const config = getDefaultConfig(__dirname);

// const { transformer, resolver } = config;

// config.transformer = {
//   ...transformer,
//   babelTransformerPath: require.resolve("react-native-svg-transformer/expo"),
// };

// config.resolver = {
//   ...resolver,
//   assetExts: resolver.assetExts.filter((ext) => ext !== "svg"),
//   sourceExts: [...resolver.sourceExts, "svg"],
// };

const nativeWindConfig = withNativeWind(config, {
  input: "./global.css",
});

const nativeWindResolve = nativeWindConfig.resolver.resolveRequest;

// react-native-css redirects every `react-native` import to its own
// component shim. The shim does not re-export everything react-native does
// (e.g. AssetRegistry), which breaks libraries that import internals such as
// expo-asset. Let those libraries resolve the real react-native module.
const resolveRequest = (context, moduleName, platform) => {
  const origin = context.originModulePath ?? "";
  const isExpoAssetInternal =
    origin.includes(`${path.sep}expo-asset${path.sep}`) ||
    origin.includes(`${path.sep}expo-font${path.sep}`);

  if (moduleName === "react-native" && isExpoAssetInternal) {
    return context.resolveRequest(context, moduleName, platform);
  }

  return nativeWindResolve(context, moduleName, platform);
};

module.exports = {
  ...nativeWindConfig,
  resolver: {
    ...nativeWindConfig.resolver,
    resolveRequest,
  },
};
