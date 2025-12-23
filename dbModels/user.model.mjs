import mongoose from "mongoose";

//  define schema
const userSchema = new mongoose.Schema(
  {
    telegramId: {
      type: String,
      required: true,
      unique: true,
    },
    userName: {
      type: String,
      required: true,
    },
    country: {
      type: String,
    },
    //    subscription
    subscription: {
      type: {
        type: String,
        enum: ["freetier", "monthly", "yearly"],
        default: "freetier",
      },
      active: {
        type: Boolean,
        default: false,
      },
      expiresAt: {
        type: Date,
      },
    },

    // free trials
    freeTrials: {
      active: {
        type: Boolean,
        default: true,
      },
      count: {
        type: Number,
        default: 2,
      },
    },

    //    tx records
    payments: [
      {
        txHash: {
          type: String,
        },
        amount: {
          type: Number,
          default: 0.0,
        },
        network: {
          type: String,
          default: "solana",
        },
        status: {
          type: String,
          enum: ["pending", "confirmed", "failed"],
          default: "pending",
        },
        paidAt: {
          type: Date,
          default: Date(),
        },
      },
    ],
    isBanned: {
      type: Boolean,
      default: true,
    },

    //    unique one time payment code for usdc transaction ;
    oneTimePaymentCode: {
      type: String,
      unique: true,
    },

    // role ;
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const userModel = mongoose.model(userSchema, "userModel");

export default userModel;
