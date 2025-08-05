const ipAddress = `192.168.0.250`;
const ApiDomain = `http://${ipAddress}:5000`;

export default async function ApiRequest(endpoint, method, body = null) {
    try {
        var headers ={
            "Content-Type": "application/json",
        }

        const response = await fetch(`${ApiDomain}/${endpoint}`, {
            method: method,
            headers: headers,
            body: body,
        });

        return response;
    } catch (error) {
        console.error("Sunucu hatası: ", error);
        alert("Sunucu hatası: " + error.message);
    }
}