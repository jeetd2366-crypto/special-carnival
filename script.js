const apiKey = "eAzUBkoLG1RoEP5XeaDy86xDGG4ccTCXmO27yxEC";

async function findHospital() {

    const hospitalName =
    document.getElementById("disease").value.trim();

    const result =
    document.getElementById("result");

    if(hospitalName === "")
    {
        alert("Please Enter Hospital Name");
        return;
    }

    result.innerHTML = "<h3>Searching...</h3>";

    try {

        const response = await fetch(
            `https://api.api-ninjas.com/v1/hospitals?name=${hospitalName}`,
            {
                method:"GET",
                headers:{
                    "X-Api-Key": apiKey
                }
            }
        );

        const data = await response.json();

        console.log(data);

        if(!data || data.length === 0)
        {
            result.innerHTML =
            "<h3>No Hospital Found</h3>";
            return;
        }

        let output = "";

        data.forEach(hospital => {

           output += `
<div class="hospital-item">

    <div class="hospital-name">
        ${hospital.name || "Not Available"}
    </div>

    <div class="hospital-country">
        ${hospital.city || hospital.state || "Not Available"}
    </div>

</div>
`;
        });

        result.innerHTML = output;
    }

    catch(error)
    {
        console.log(error);

        result.innerHTML =
        "<h3>API Error</h3>";
    }
}