import axios from "axios";

const checkApi = async () => {
    try {
        const response = await axios.get("http://localhost:4000/api/doctor/list");
        console.log("Status:", response.status);
        console.log("Data:", JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error("Error:", error.message);
        if (error.response) {
            console.error("Response data:", error.response.data);
        }
    }
};

checkApi();
