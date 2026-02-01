const MemeUSDT = artifacts.require("MemeUSDT");

module.exports = async function (deployer) {
  await deployer.deploy(MemeUSDT);
};
