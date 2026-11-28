export const login = async (request) => {
    try {
        const { username, password } = request.body;

        const user = { id: 1, username: "admin" }; // Mock user object for demonstration

        const token = request.server.jwt.sign({ 
            id: user.id,
            username: user.username
        }, {
            expiresIn: "1h"
        });
        return { message: "Login successful", token };
    } catch (err) {
        return { error: "Login failed", details: err.message };
    }
}