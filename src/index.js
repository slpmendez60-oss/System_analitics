import readline from "readline";
import chalk from "chalk"; // 👉 Importar chalk
import * as logger from "./modules/logger.js";
import * as monitor from "./modules/monitor.js";
import { startCLI } from "./modules/cli.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function menu() {
  console.clear();
  console.log(chalk.cyan("================================="));
  console.log(chalk.blue.bold("   🔹 Proyecto system-analitics 🔹"));
  console.log(chalk.cyan("=================================\n"));

  console.log(chalk.yellow("1.") + " Registro y depuración (Logger)");
  console.log(chalk.yellow("2.") + " Monitor del sistema");
  console.log(chalk.yellow("3.") + " Herramienta CLI");
  console.log(chalk.red("4.") + " Salir\n");

  rl.question(chalk.green("👉 Selecciona una opción: "), (opcion) => {
    switch (opcion) {
      case "1":
        ejecutarLogger();
        break;
      case "2":
        ejecutarMonitor();
        break;
      case "3":
        ejecutarCLI();
        break;
      case "4":
        console.log(chalk.magenta("\n👋 ¡Hasta luego!"));
        rl.close();
        break;
      default:
        console.log(chalk.bgRed.white("\n❌ Opción inválida"));
        volverAlMenu();
    }
  });
}

function ejecutarLogger() {
  logger.startSystem();
  logger.timerStart("⏱️ ProcesoPrincipal");

  // Simulación de accesos
  logger.logAccess("Carlos");
  logger.logAccess("Ana");
  logger.logAccess("Carlos");

  logger.warn("Capacidad de usuarios alcanzando el límite");
  logger.error("No se pudo conectar a la base de datos");

  // Mostrar tabla de usuarios
  const usuarios = [
    { nombre: "Carlos", rol: "Admin" },
    { nombre: "Ana", rol: "User" },
  ];
  logger.table(usuarios);

  logger.timerEnd("⏱️ ProcesoPrincipal");
  volverAlMenu();
}

function ejecutarMonitor() {
  monitor.startMonitor(3000);
  rl.question(chalk.yellow("\n⏹️ Presiona ENTER para detener el monitor..."), () => {
    monitor.stopMonitor();
    volverAlMenu();
  });
}

function ejecutarCLI() {
  startCLI({ logger, monitor }, rl, () => {
    volverAlMenu(); // vuelve al menú cuando el usuario escriba "salir"
  });
}

function volverAlMenu() {
  rl.question(chalk.green("\nPresiona ENTER para volver al menú..."), () => {
    menu();
  });
}

// Inicia el menú principal
menu();
