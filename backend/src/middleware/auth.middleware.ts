import { Request, Response, NextFunction } from "express";
import { verifierJeton, DonneesJeton } from "../config/jwt";

declare global {
  namespace Express {
    interface Request {
      utilisateur?: DonneesJeton;
    }
  }
}

// Vérifie que l'utilisateur possède un jeton valide.
export function authentifier(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const autorisation = req.headers.authorization;

  if (!autorisation || !autorisation.startsWith("Bearer ")) {
    res.status(401).json({
      success: false,
      message: "Authentification requise.",
    });
    return;
  }

  const token = autorisation.substring(7);

  try {
    req.utilisateur = verifierJeton(token);
    next();
  } catch {
    res.status(401).json({
      success: false,
      message: "Jeton invalide ou expiré.",
    });
  }
}

// Vérifie le rôle de l'utilisateur.
export function autoriserRoles(...rolesAutorises: DonneesJeton["role"][]) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    if (!req.utilisateur) {
      res.status(401).json({
        success: false,
        message: "Authentification requise.",
      });
      return;
    }

    if (!rolesAutorises.includes(req.utilisateur.role)) {
      res.status(403).json({
        success: false,
        message: "Vous n'avez pas les permissions nécessaires.",
      });
      return;
    }

    next();
  };
}
