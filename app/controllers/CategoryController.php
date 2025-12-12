<?php

class CategoryController
{
    public function list(): void
    {
        require __DIR__ . '/../views/categories-list.php';
    }

    public function showForm(): void
    {
        require __DIR__ . '/../views/category-form.php';
    }
}
