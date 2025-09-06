import express from "express";
import authRoutes from "./routes/authRoutes"; // 👈 importa tus rutas
import usersRoutes from "./routes/userRoutes";

const app = express();
app.use(express.json());

// usa el router en /auth
app.use("/auth", authRoutes); // 👈 ahora sí reconoce /auth/register
app.use("/users", usersRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});