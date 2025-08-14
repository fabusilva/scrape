import { createServer } from "./src/server";

function main() {
    const app = createServer();
    const PORT = 8000;
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}/api`);
    });
}
main();