const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");
const ethers = require("ethers");
const StakingDashboardABI = require("../../lib/abis/stakingDashboard.json");

// Contract addresses
const STAKING_DASHBOARD_ADDRESS = "0xd33e9676463597AfFF5bB829796836631F4e2f1f";

// Holesky rpc
const HOLESKY_RPC_URL = "https://ethereum-holesky-rpc.publicnode.com";

const provider = new ethers.JsonRpcProvider(HOLESKY_RPC_URL);
const contract = new ethers.Contract(
  STAKING_DASHBOARD_ADDRESS,
  StakingDashboardABI,
  provider
);

exports.getRank = asyncErrorHandler(async (req, res, next) => {
  const { address } = req.params;

  const topCount = 100;

  const [stakerAddresses] = await contract.getLeaderboard(topCount);
  const index = stakerAddresses.findIndex(
    (addr) => addr.toLowerCase() === address.toLowerCase()
  );
  const rank = index >= 0 ? index + 1 : null;

  console.log("my rank: ", rank);

  res.status(200).json({
    success: true,
    address,
    rank: rank,
  });
});
