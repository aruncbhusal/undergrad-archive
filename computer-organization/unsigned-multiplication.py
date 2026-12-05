from binary_operations import lshift
from adder_subtracter import addbinary

a="110101"
b="10110"

def multiplier(a,b):
    mul=""
    for i in range(len(b)):
        mul=lshift(mul)
        print(mul)
        if (b[0]=='1'):
            mul=addbinary(mul,a)
        b=b[1:]
    return mul
        
print(f"The product is: {multiplier(a,b)}")