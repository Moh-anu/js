let X=70; 
try {
    p=X+Y;
    p=X*Y;
    console.log('p:',p);
}
catch (err)
{
    console.log('error:',err.message);
}