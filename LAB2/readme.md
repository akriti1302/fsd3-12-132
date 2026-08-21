# FILE SYSTEM (FS Module)
FS module directly comunicate with operating system rather than the browser
the common operations on a file or folder are 
1. file -> write File,
Read File ,Append File
2. folder -> Mkdir/Md,Rmdir/rm,readdir
3. file metadat -> stat , lstat ,rstat
4. watch-> watch ,unwatch
5. stream -> readstream(), writeStream()


all functions are promise so it must be called with await keyword
# CRUD project
assume we are making a cart related project
1. user can add any product (id,name,price,qty)into cart
2. user can see all the items of cart 
3. user can remove item from cart
4. user can also update quantity of product
5. all the items should be stored after temination of project 