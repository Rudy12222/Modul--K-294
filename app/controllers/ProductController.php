<?php

class ProductController
{
    public function list(): void
    {
        require __DIR__ . '/../views/products-list.php';
    }

    public function showForm(): void
    {
        require __DIR__ . '/../views/product-form.php';
    }
}
