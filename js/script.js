// login browser alert
$("#submit").click(function() {            //jquery method
    if ($("#email").val() ===""  &&             //conditional statement
        $("#password").val() ==="") {
            alert("Email and password required")
        } else { 
            alert ("Email and Password accepted")
        }
});

// shop alert
$("#submit2").click(function() {            //jquery method
    if ($("#webname").val() ===""  &&           //conditional statement
        $("#web_content").val() ==="") {
            alert("Error input! Please make sure to input for your website sake!")
        } else {
           alert ("Submitted! wait for response :) Redirecting at Homepage") 
           window.location.href = "index.html";     // to redirect to the target html page
        } 
});


//home page small animation 
$(".open").click(function() {       //jquery method
    $("html, body").animate({
        scrollTop: $("#option2").offset().top
    }, 1000);
});

$(".open").click(function() {       //jquery method
  $("#box").animate({
    left: "200px",
    opacity: 0.5,
    height: "150px",
    width: "150px"
  }, 1000);
});
$(".open").click(function() {           //jquery method
  $("#box2").animate({
    right: "200px",
    opacity: 0.5,
    height: "150px",
    width: "150px"
  }, 1000);
});
$(".open").click(function() {           //jquery method
  $("#box3").animate({
    left: "200px",
    opacity: 0.0,
    height: "150px",
    width: "150px"
  }, 1000);
});
$(".open").click(function() {           //jquery method
  $("#box4").animate({
    right: "200px",
    opacity: 0.0,
    height: "150px",
    width: "150px"
  }, 1000);
});


function toggle() {         //function
    const $input = $("#password");
    $input.attr("type", $input.attr("type") === "text" ? "password" : "text");
}



//register page
let users = [];       // two data structures
let userStack = [];   

$('#userForm').on('submit', function(event) {       // jquery method
    event.preventDefault(); 

    const user = {
        name: $('#name').val(),              // jquery methods
        middlename: $('#middlename').val(),           
        lastname: $('#lastname').val(),
        age: $('#age').val(),        
        email: $('#email').val()            
    };

    users.push(user);       //methods that pushes the input to the array and stack
    userStack.push(user);      
    displayUsers();

    $('#name, #middlename, #lastname, #age, #email').val('');   // to make inputs back to empty
});
    //register page conditional
$('#undo').click(function() {       // jquery method
    if (userStack.length > 0) {             //conditional statements
        const lastUser = userStack.pop();          
        users = users.filter(u => u !== lastUser);     //method, to remove last user and keep the not equal 
        displayUsers();                                // and keep the not equal in lastuser
        alert ("Last user successfully removed") 
    } else {
        alert("No more users");
    }
});

function displayUsers() {          //functions
    $('#table1 table tr:not(:first)').remove();

    for (let i = 0; i < users.length; i++) {      //loop and to put the ouput inside the table using back ticks
        const newRow = `<tr>                    
            <td>${users[i].name}</td>
            <td>${users[i].middlename}</td>        
            <td>${users[i].lastname}</td>
            <td>${users[i].age}</td>
            <td>${users[i].email}</td>
        </tr>`;
        $('#table1 table').append(newRow);   //method, to add new row
    }
}


