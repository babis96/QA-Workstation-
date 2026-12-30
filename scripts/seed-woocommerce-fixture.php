<?php
// Used only inside the disposable CI WordPress containers.
if (!class_exists('WC_Product_Simple')) {
    throw new RuntimeException('WooCommerce is not active');
}
$price = getenv('QA_SEED_PRICE');
if (!is_string($price) || !preg_match('/^[0-9]{1,3}[.][0-9]{2}$/', $price)) {
    throw new RuntimeException('Invalid synthetic price');
}
$product = new WC_Product_Simple();
$product->set_name('QA synthetic product');
$product->set_sku('QA-SHARED');
$product->set_status('publish');
$product->set_catalog_visibility('visible');
$product->set_regular_price($price);
$product->set_price($price);
$product->set_manage_stock(true);
$product->set_stock_quantity(8);
$product_id = $product->save();
if (!$product_id) {
    throw new RuntimeException('Synthetic product could not be saved');
}
// A real unsupported product type verifies the adapter's rejection boundary.
$grouped = new WC_Product_Grouped();
$grouped->set_name('QA synthetic grouped product');
$grouped->set_sku('QA-UNSUPPORTED');
$grouped->set_status('publish');
$grouped->set_catalog_visibility('visible');
$grouped->set_children(array($product_id));
$grouped_id = $grouped->save();
if (!$grouped_id) {
    throw new RuntimeException('Synthetic grouped product could not be saved');
}
echo 'QA_PRODUCT_ID=' . $product_id . PHP_EOL;
echo 'QA_GROUPED_ID=' . $grouped_id . PHP_EOL;
