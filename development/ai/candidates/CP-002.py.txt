def discover_selectors(elements):
    """Discover selectors grouped by role.

    Args:
        elements: list of dicts, each with 'selector' (str) and 'role' (str).

    Returns:
        dict with keys 'search','product','cart','checkout','unknown', each mapping to a list of distinct nonempty selectors in input order.

    Raises:
        ValueError: if any element is malformed.
    """
    known_roles = {'search', 'product', 'cart', 'checkout'}

    # Initialise result containers
    result = {role: [] for role in known_roles}
    result['unknown'] = []

    # Track seen selectors to ensure distinctness while preserving order
    seen = {role: set() for role in known_roles}
    seen_unknown = set()

    # Validate top-level input
    if not isinstance(elements, list):
        raise ValueError("Input must be a list")

    for idx, elem in enumerate(elements):
        # Validate structure
        if not isinstance(elem, dict):
            raise ValueError(f"Element at index {idx} is not a dictionary")
        if 'selector' not in elem or 'role' not in elem:
            raise ValueError(f"Element at index {idx} missing 'selector' or 'role'")
        selector = elem['selector']
        role = elem['role']

        if not isinstance(selector, str) or not isinstance(role, str):
            raise ValueError(f"Element at index {idx} has non-string 'selector' or 'role'")
        # Only literally empty strings are invalid; whitespace-only strings are non-empty
        if selector == '':
            raise ValueError(f"Element at index {idx} has empty selector")
        if role == '':
            raise ValueError(f"Element at index {idx} has empty role")

        # Collect selectors
        if role in known_roles:
            if selector not in seen[role]:
                seen[role].add(selector)
                result[role].append(selector)
        else:
            if selector not in seen_unknown:
                seen_unknown.add(selector)
                result['unknown'].append(selector)

    return result
