import { User } from '../models/index.js';

// Reward Controller - handles rewards-related business logic
class RewardController {
  static async getRewards(req, res, next) {
    try {
      const user = await User.findById(req.user.id);
      const stars = user?.stars || 0;

      const tiers = [
        { stars: 25, reward: 'Customization', icon: '✨' },
        { stars: 100, reward: 'Handcrafted Drink', icon: '☕' },
        { stars: 200, reward: 'Breakfast Item', icon: '🥐' },
        { stars: 400, reward: 'Lunch Item', icon: '🥙' },
      ];

      res.json({
        stars,
        tiers,
        nextReward: tiers.find((tier) => tier.stars > stars) || null,
        redeemableRewards: tiers.filter((tier) => tier.stars <= stars),
      });
    } catch (error) {
      next(error);
    }
  }
}

export { RewardController };
