import { defineConfig } from "vitest/config";
export default defineConfig({
    test: {
        env: {
            NODE_ENV: "test",
            MONGODB_URI: "mongodb://localhost:27017/zenin-test",
        },
    },
});
//# sourceMappingURL=vitest.config.js.map
