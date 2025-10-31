import type { Request, Response } from "express";
import User from "../models/User.ts";

const getReferralHierarchy = async (
  username: string,
  level = 0
): Promise<any[]> => {
  if (level >= 10) return [];

  const referrals = await User.find({ referralUsername: username });

  const result = await Promise.all(
    referrals.map(async (ref) => ({
      username: ref.username,
      referrals: await getReferralHierarchy(ref.username, level + 1),
    }))
  );

  return result;
};

const getReferrals = async (req: Request, res: Response) => {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({
        status: "ERROR",
        message: "Username parameter is required",
      });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({
        status: "ERROR",
        message: "User not found",
      });
    }

    const referralTree = await getReferralHierarchy(username);

    return res.status(200).json({
      username: user.username,
      referrals: referralTree,
    });
  } catch (error) {
    console.error("Error fetching referral hierarchy:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Failed to fetch referral hierarchy",
    });
  }
};

export default getReferrals;
