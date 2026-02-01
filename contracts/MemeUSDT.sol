// SPDX-License-Identifier: MIT
pragma solidity 0.8.27;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

/// @title MemeUSDT (musdt) - BEP20 (OpenZeppelin)
/// @notice ERC20 token using OpenZeppelin libraries, mintable by owner and burnable by holders.
contract MemeUSDT is ERC20, Ownable, ERC20Burnable {
    constructor() ERC20("Memeusdt", "musdt") {
        // 21,000,000,000 * 10^18 = 21 billion tokens with 18 decimals
        uint256 initialSupply = 21_000_000_000 * 10 ** decimals();
        _mint(msg.sender, initialSupply);
    }

    /// @notice Owner can mint more tokens if needed.
    /// @dev Restricted to owner via Ownable
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
