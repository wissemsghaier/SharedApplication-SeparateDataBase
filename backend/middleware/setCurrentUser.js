export const setCurrentUser = async (req, res, next) => {
  try {
    const sequelize = req.ordineDb;
    if (!sequelize) return next();

    // 🔹 Définir l’utilisateur courant pour PostgreSQL (audit)
    await sequelize.query(
      `SET session "app.current_user" = :email`,
      { replacements: { email: req.user?.email || 'system' } }
    );

    next();
  } catch (err) {
    console.error("❌ setCurrentUser error:", err);
    next(err);
  }
};
