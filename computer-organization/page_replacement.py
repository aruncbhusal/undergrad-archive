NUM_BLOCKS = 3
cache = []
cache_counter = []
hit_count = 0
total = 0

def add_page(n):
    global hit_count
    if n in cache:
        block_index = cache.index(n)
        print(f"Page hit at block {block_index}!")
        for _ in range(len(cache_counter)): 
            if cache_counter[_] < cache_counter[block_index]:
                cache_counter[_] += 1
        cache_counter[block_index] = 0
        hit_count += 1
        
    else:
        if len(cache) < NUM_BLOCKS:
            cache.append(n)
            for _ in range(len(cache_counter)):
                cache_counter[_] += 1
            cache_counter.append(0)
        else:
            block_index = cache_counter.index(max(cache_counter))
            cache[block_index] = n
            for _ in range(len(cache_counter)):
                cache_counter[_] += 1
            cache_counter[block_index] = 0
            
while True:
    num = int(input("Enter the next request: "))
    total += 1
    add_page(num)
    print(f"The cache/counter looks like:\n{cache}\n{cache_counter}")
    print(f"Hit Ratio: {hit_count/total}\nMiss Ratio: {(total-hit_count)/total}")