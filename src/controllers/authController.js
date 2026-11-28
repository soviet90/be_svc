export const login = async (request) => {
    try {
        const { username, password, role } = request.body;

        const user = { id: 1, username, role }; // Mock user object for demonstration

        const token = request.server.jwt.sign({
            id: user.id,
            username: user.username,
            role: user.role
        }, {
            expiresIn: "1h"
        });
        return { message: "Login successful", token };
    } catch (err) {
        return { error: "Login failed", details: err.message };
    }
}


export function authorize(roles = []) {
    return async function (request, reply) {
        const userRole = request.user?.role;
        if (!roles.includes(userRole)) {
            return reply.code(403).send({ message: "You do not have permission to access this resource" });
        }
    }
}