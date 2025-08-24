setInterval(() => {
    let d = new Date();
    let htime = d.getHours();
    let mtime = d.getMinutes();
    let stime = d.getSeconds();

    let hrotation = 30 * htime + mtime / 2;
    let mrotation = 6 * mtime;
    let srotation = 6 * stime;

    document.getElementById("hour").style.transform = `rotate(${hrotation}deg)`;
    document.getElementById("min").style.transform = `rotate(${mrotation}deg)`;
    document.getElementById("sec").style.transform = `rotate(${srotation}deg)`;
}, 1000);



/*Step-by-Step Explanation

setInterval(..., 1000)

Runs the function inside every 1000 milliseconds (1 second).

Keeps updating the clock hands in real time.

let d = new Date();

Date() is a built-in JavaScript object.

It stores the current system time (hours, minutes, seconds, etc.).

Getting the current time:

d.getHours() → Returns hour (0–23).

d.getMinutes() → Returns minutes (0–59).

d.getSeconds() → Returns seconds (0–59).

Convert time → rotation (angles in degrees):

A clock is 360° in a circle.

Hour hand: 360° / 12 = 30° per hour
→ 30 * htime
→ but we also add (mtime / 2) so the hour hand moves gradually as minutes pass.
(Example: at 3:30, hour hand points halfway between 3 and 4).

Minute hand: 360° / 60 = 6° per minute
→ 6 * mtime

Second hand: 360° / 60 = 6° per second
→ 6 * stime

Rotate the hands:

style.transform = rotate(deg) → Rotates each div (hour, min, sec) by the calculated angle.

This visually moves the hands to the correct position.

✅ So the logic is:

Take current time → Convert into angles → Apply rotation on clock hands → Update every 1 second.*/