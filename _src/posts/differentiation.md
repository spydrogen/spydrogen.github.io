---
title: Differentiation – An Intuitive Approach
slug: differentiation
date: 2024-12
label: Calculus
art: secant
---
## Derivative

A clever way to get around dividing by zero, differentiation is a mathematical tool with which the instantaneous slopes of graphs can be found with complete precision. The general formula for a derivative is:

$$\frac{d}{dx}f(x)=\lim_{\Delta x\to 0}\frac{f(x+\Delta x)-f(x)}{\Delta x}.$$

There are many interpretations of differentiation, but a geometrical interpretation is best for those who wish to understand differentiation more intuitively. The geometric interpretation of differentiation is about drawing a tangent line to a point on a curved graph to find the slope at that point. Now, to draw that line, one can only approach it in two ways, by drawing using a compass, and of course, by differentiating (provided you have the function of the graph).

If you want to draw a tangent line by hand, it is not that difficult. But how does one know what the tangent line is? Since differentiation is used in a variety of systems today, the tangent line needs to be mathematically defined, so that a machine could do it as well as (if not better than) a human and do it indefinitely.

## How to differentiate a function

The first point of concern is the tangent line. How do you define the tangent line mathematically?

It is usually defined like this:

$$(y-y_0)=m(x-x_0),$$

where $y_0$ and $x_0$ are the coordinates of the point on the graph at which the slope of the graph is to be determined. If one wants to find the tangent line’s equation, it might be for the slope of the graph or just to get the tangent itself. For the purposes concerning differentiation, both can be done, but in this case, the focus is on the slope.

How would one find the slope if one were given the tangent line? One would use the formula, $\dfrac{y_2-y_1}{x_2-x_1}$. This will give an exact answer when used in the case of a straight-line graph, since all the points on that line will be connected by one straight line. But this is not applicable to curved graphs. To some extent, the slope can be found by drawing a tangent line by hand or compass, but this will not suit any practical purpose as the result will not be exact.

The process of differentiation, however, is still closely related to finding slope of a straight line.

Imagine, for example, that one has a curved graph. One wants to find the slope of the tangent to a point $(x,\,f(x))$ on the graph. To do that, one must find another point $(x+\Delta x,\,f(x+\Delta x))$ which differs from the first by $\Delta x$. Now this will not even get one close to the correct answer since this equation gives the slope of a secant line crossing the curve at the desired point $(x,\,f(x))$ and another $(x+\Delta x,\,f(x+\Delta x))$. However, when this difference $\Delta x$ approaches 0, the other point matches the desired point, giving us the required instantaneous slope.

Therefore, we derive the formula:

$$\lim_{\Delta x\to 0}\frac{f(x+\Delta x)-f(x)}{\Delta x}$$

This method works for any differentiable function. But there still remains the question of how to divide by $\Delta x$ when it approaches zero.

The answer is simple, simplify the function to the form where the denominator no longer contains the $\Delta x$. Then, take the limit, and ergo obtain a function for the slope of a point on the graph, containing only the variable $x$. To find the derivative at a point, plug in the $x$ value of that point, and the obtained result is the slope of the tangent line drawn to that point. This slope can be further used to obtain an equation for the tangent line.

There is one last thing left, i.e., the notation for a derivative. Over the years, many notations have emerged. But the most common one is the *Leibniz* notation ($\dfrac{d}{dx}f(x)$ or just $\dfrac{dy}{dx}$, for rate of change of $y$ with respect to $x$)

Therefore, the formula becomes:

$$\frac{d}{dx}f(x)=\lim_{\Delta x\to 0}\frac{f(x+\Delta x)-f(x)}{\Delta x}.$$
