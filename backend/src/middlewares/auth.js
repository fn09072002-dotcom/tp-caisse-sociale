// 401 : « qui êtes-vous ? » — 403 : « je sais qui vous êtes, mais c'est interdit ».
export const exigerConnexion = (store, jetons) => (req, res, next) => {
  const [type, jeton] = (req.get('Authorization') ?? '').split(' ');
  try {
    if (type !== 'Bearer') throw new Error('Jeton absent');
    const charge = jetons.lire(jeton);
    // Relu à chaque requête : une désactivation prend effet immédiatement.
    const membre = store.trouverMembre((m) => m.id === charge.sub);
    if (!membre?.active) throw new Error('Compte inactif');
    req.utilisatrice = membre;
    req.jeton = charge;
    next();
  } catch {
    res.status(401).json({ erreur: 'Authentification requise.' });
  }
};

export const autoriser = (...roles) => (req, res, next) => {
  if (!roles.includes(req.utilisatrice.role)) {
    return res.status(403).json({ erreur: 'Action refusée pour votre rôle.' });
  }
  next();
};
