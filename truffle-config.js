// require("dotenv").config();
// const HDWalletProvider = require("@truffle/hdwallet-provider");
// const path = require("path");

// module.exports = {
//   contracts_build_directory: path.join(__dirname, "build/contracts"),

//   networks: {
//     holesky: {
//       provider: () =>
//         new HDWalletProvider({
//           mnemonic: {
//             phrase: process.env.MNEMONIC
//           },
//           providerOrUrl: process.env.ALCHEMY_API
//         }),
//       network_id: 17000,
//       confirmations: 2,
//       timeoutBlocks: 200,
//       skipDryRun: true
//     },
//   },

//   compilers: {
//     solc: {
//       version: "0.8.27",
//       settings: {
//         optimizer: {
//           enabled: true,
//           runs: 200
//         }
//       }
//     }
//   },

//   plugins: ["truffle-plugin-verify"],

//   api_keys: {
//     holesky: process.env.ETHERSCAN_API_KEY
//   }
// };




// require("dotenv").config();
// const HDWalletProvider = require('@truffle/hdwallet-provider');
// const path = require("path");

// module.exports = {
//   contracts_build_directory: path.join(__dirname, "build/contracts"),

//   networks: {
//     sepolia: {
//       provider: () =>
//         new HDWalletProvider({
//           mnemonic: {
//             phrase: process.env.MNEMONIC
//           },
//           providerOrUrl: process.env.ALCHEMY_API // Make sure this is a Sepolia URL
//         }),
//       network_id: 11155111, // Sepolia Chain ID
//       confirmations: 2,
//       timeoutBlocks: 200,
//       skipDryRun: true
//     },
//   },

//   compilers: {
//     solc: {
//       version: "0.8.27",
//       settings: {
//         optimizer: {
//           enabled: true,
//           runs: 200
//         }
//       }
//     }
//   },

//   plugins: ["truffle-plugin-verify"],

//   api_keys: {
//     etherscan: process.env.ETHERSCAN_API_KEY
//   }
// };


// ALCHEMY_API="https://eth-sepolia.g.alchemy.com/v2/O1Jw8ufHZcujBzvS_pHtT_wdrA9nIi7h"

// ALCHEMY_API="https://eth-holesky.g.alchemy.com/v2/O1Jw8ufHZcujBzvS_pHtT_wdrA9nIi7h"



// require("dotenv").config();
// const HDWalletProvider = require('@truffle/hdwallet-provider');
// const path = require("path");

// module.exports = {
//   contracts_build_directory: path.join(__dirname, "build/contracts"),

//   networks: {
//     mainnet: {
//       provider: () =>
//          new HDWalletProvider({
//           privateKeys: [process.env.PRIVATE_KEY], // ✅ Use your private key
//           providerOrUrl: process.env.ALCHEMY_API, // ✅ Your Alchemy mainnet URL
//         }),
//       network_id: 1,
//       confirmations: 2,
//       timeoutBlocks: 200,
//       skipDryRun: true
//     },
//   },

//   compilers: {
//     solc: {
//       version: "0.8.27",
//       settings: {
//         optimizer: {
//           enabled: true,
//           runs: 200
//         }
//       }
//     }
//   },

//   plugins: ["truffle-plugin-verify"],

//   api_keys: {
//     etherscan: process.env.ETHERSCAN_API_KEY
//   }
// };









// // MNEMONIC="captain grab husband million federal right between client agree review brave file"



require("dotenv").config();
const HDWalletProvider = require("@truffle/hdwallet-provider");
const path = require("path");

module.exports = {
  contracts_build_directory: path.join(__dirname, "build/contracts"),

  networks: {
    bsctestnet: {
      provider: () =>
        new HDWalletProvider({
          privateKeys: [process.env.PRIVATE_KEY],
          providerOrUrl: process.env.BSC_TESTNET_RPC,
        }),
      network_id: 97,
      confirmations: 5,
      timeoutBlocks: 200,
      skipDryRun: true,
    },
  },

  compilers: {
    solc: {
      version: "0.8.27",
      settings: {
        optimizer: { enabled: true, runs: 200 },
      },
    },
  },

  plugins: ["truffle-plugin-verify"],

  api_keys: {
    bscscan: process.env.BSCSCAN_API_KEY, // ✅ correct key name for BSC
  },
};


// require("dotenv").config();
// const HDWalletProvider = require("@truffle/hdwallet-provider");
// const path = require("path");

// module.exports = {
//   contracts_build_directory: path.join(__dirname, "build/contracts"),

//   networks: {
//     bscmainnet: {
//       provider: () =>
//         new HDWalletProvider({
//           privateKeys: [process.env.PRIVATE_KEY],
//           providerOrUrl: process.env.BSC_MAINNET_RPC,
//         }),
//       network_id: 56,
//       confirmations: 10,
//       timeoutBlocks: 500,
//       skipDryRun: false,
//     },
//   },

//   compilers: {
//     solc: {
//       version: "0.8.27", // 👈 Match your actual Solidity version
//       settings: {
//         optimizer: {
//           enabled: true,
//           runs: 200,
//         },
//       },
//     },
//   },

//   plugins: ["truffle-plugin-verify"],

//   api_keys: {
//     bscscan: process.env.BSCSCAN_API_KEY, // 👈 use 'etherscan' instead of 'bscscan'
//   },
// };
