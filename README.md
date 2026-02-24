**1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?**

Think of getElementById like finding someone by their exact ID card. It only grabs one single item. getElementsByClassName grabs a group of items that share the same class.

But querySelector and querySelectorAll are my favorites. They let you use normal CSS styles (like .card or #btn). querySelector gets the very first match it finds, and querySelectorAll gets all of them at once.

**2. How do you create and insert a new element into the DOM?**

It’s a simple two-step job. First, make the element from scratch using document.createElement('div'). Second, find an existing box (parent element) on your page and put your new element inside it using appendChild(). That's it!

**3. What is Event Bubbling? And how does it work?**

Imagine dropping a stone in water and seeing the ripples. If you click a button inside a div, the click hits the button first. Then, the click "bubbles" up to the parent div, and keeps moving up to the main document.

**4. What is Event Delegation in JavaScript? Why is it useful?**

Since clicks bubble up, we can do a really smart trick. Instead of putting a click listener on 50 different buttons, we just put one listener on their main parent box. The parent catches all the clicks for us. It saves memory and works perfectly even if you add new buttons later.

**5. What is the difference between preventDefault() and stopPropagation() methods?**

preventDefault() stops the browser's normal habit. For example, it stops a form from reloading the whole page when you click submit.

stopPropagation() stops the "bubbling" we just talked about. It tells the click to stay right where it is and not travel up to the parent elements.