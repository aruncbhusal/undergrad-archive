from adder_subtracter import pad, reverse, addbinary


def binary_multiply(a, b):
    a, b = pad(a, b)
    a = reverse(a)
    b = reverse(b)
    product = "0" * (len(a) + len(b))
    
    for i in range(len(b)):
        if b[i] == "1":
            partial_product = reverse(a) + "0" * i
            product = addbinary(product, partial_product)
    
    return product

a = input("Enter the multiplicand: ")
b = input("Enter the multiplier: ")
result = binary_multiply(a, b)
print(f'The multiplication result is: {result}')