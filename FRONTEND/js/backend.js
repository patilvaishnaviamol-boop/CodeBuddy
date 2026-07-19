// CodeBuddy Backend Connection

const API_URL = "http://localhost/CodeBuddy/backend/";


// Load Courses
async function loadCourses() {

    try {

        const response = await fetch(
            API_URL + "courses.php"
        );


        const courses = await response.json();


        const courseContainer =
        document.getElementById("course-container");


        courses.forEach(course => {

            const card = document.createElement("div");

            card.className = "course-card";


            card.innerHTML = `

                <h2>${course.name}</h2>

                <p>
                    Level: ${course.level}
                </p>

                <p>
                    ${course.description}
                </p>

                <button>
                    Start Learning
                </button>

            `;


            courseContainer.appendChild(card);

        });


    }

    catch(error){

        console.log(
            "Backend connection error:",
            error
        );

    }

}



// Run when page opens

if(document.getElementById("course-container"))
{
    loadCourses();
}