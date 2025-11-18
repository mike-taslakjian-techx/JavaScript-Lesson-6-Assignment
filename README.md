**Task 1:** Save User Profile with localStorage

**Requirements:**

Create a form with inputs: Name, Email, and a Submit button

On form submission save the data as an object { name, email } in localStorage 
On page load:
 - Check if profile data exists in localStorage
 - If yes, parse it and log it to the console
 
 Make sure data persists across page reloads

**Task 2: Temporary Note Saver with sessionStorage**

**Requirements:**

Create a texarea input and a "Save Note" button

When the button is clicked:

- Save the content of the textarea to sessionStorage
On page load:
    - Check if a saved note exists
    - If yes, populate the textarea with it

**Task 3: Cookie Consent Banner**

**Requirements:**

Show a cookie consent banner with a message and an "Accept" button

When "Accept" is clicked:
           - Set a cookie named consent with value true that expires in 7 days.
           - Hide the banner

On page load:
- Check if the consent cookie exists and is true
- If yes, do not show the banner

**Task 4: Clear Storage and Cookies**

**Requirements:**

Add a "Clear All" button somewhere on the page

When clicked:

Clear localStorage

Clear sessionStorage

Delete the consent cookie

Log a message: "All storage cleared!"



**Task 5: Fetch a Joke with async/await**

**Requirements:**

Create a button labeled "Get Joke" and a div below it to show the joke.

On button click:

Call https://icanhazdadjoke.com/.

Set request header

Display the joke text inside

Use try...catch to handle any errors:

If there’s an error, display "Failed to fetch joke.".

**Task 6: Countdown Timer using setTimeout**

**Requirements:**

Create a button labeled "Start Countdown".

When clicked:

Start a countdown from 5 to 0.

Display one number per second in an HTML element

When countdown reaches 0, display "Go!" instead of the number.

**Task 7: Tick Logger using setInterval and clearInterval**

**Requirements:**

Add two buttons: "Start Ticking" and "Stop Ticking".

When "Start Ticking" is clicked:

Use setInterval to log or display the word "Tick" every second.

When "Stop Ticking" is clicked!

Use clearInterval to stop the ticking.




Here's the google doc link:

https://docs.google.com/document/d/1p4HRwu957unxmgUccjG5yf3dG_AUu5IW6gWC_anZ-30/edit?tab=t.0#heading=h.s0mwr3b1qcbk