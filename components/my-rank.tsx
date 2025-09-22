"use client";

import { useEffect, useState } from "react";
import { User } from "lucide-react";
import { useWeb3 } from "./web3-provider";

export const MyRank = () => {
  const [myRank, setMyRank] = useState(null);

  const { signer } = useWeb3();

  useEffect(() => {
    const fetchMyRank = async () => {
      if (signer) {
        try {
          const address = await signer.getAddress();

          const res = await fetch(
            `http://localhost:4001/api/sbkjarmulApiTest/rank/${address}`
          );
          const data = await res.json();

          console.log(data);
          setMyRank(data.rank);
        } catch (err) {
          console.error(err);
          setMyRank(null);
        }
      }
    };

    fetchMyRank();
  }, [signer]);

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-4 gap-4">
        <h3 className="text-sm font-medium text-lightblue-700">
          My real position in ranking
        </h3>
        <User className="h-5 w-5 text-lightblue-500" />
      </div>
      <div className="text-2xl font-bold text-lightblue-950">{myRank}</div>
    </div>
  );
};
