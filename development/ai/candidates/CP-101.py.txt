def normalize_inventory(rows):
    if not isinstance(rows, list):
        raise ValueError("Input must be a list")
    
    result = []
    for i, row in enumerate(rows):
        if not isinstance(row, dict):
            raise ValueError(f"Row {i} is not a dict")
        
        if 'selector' not in row or 'tag' not in row:
            raise ValueError(f"Row {i} missing required keys 'selector' or 'tag'")
        
        selector = row['selector']
        tag = row['tag']
        
        if not isinstance(selector, str) or not isinstance(tag, str):
            raise ValueError(f"Row {i} selector and tag must be strings")
        
        if selector == "" or tag == "":
            raise ValueError(f"Row {i} contains empty string")
        
        result.append({
            'selector': selector,
            'tag': tag.lower()
        })
    
    return result
