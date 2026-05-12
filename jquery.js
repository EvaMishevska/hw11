$(function () {

    let container = $('<div id="container"></div>');
    $('body').append(container);

    let categoriesProduct = $('<div id="categoriesproduct"></div>');
    container.append(categoriesProduct);

    let product = $('<div id="product"></div>');
    container.append(product);

    let formProdyct = $('<div id="formprodyct"></div>');
    container.append(formProdyct);


    let categories = {
        catFood: [
            { name: 'Wet Food CAT', info: 'Мокрый корм, коты едят', price: 500,},
            { name: 'Dry Food CAT', info: 'Сухой корм, коты едят', price: 1000,},
            { name: 'Yummy Food CAT', info: 'Вкусный корм, коты едят', price: 100,},
        ],
        dogFood: [
            { name: 'Wet Food DOG', info: 'Мокрый корм, собаки едят', price: 400,},
            { name: 'Dry Food DOG', info: 'Сухой корм, собаки едят', price: 800,},
            { name: 'Yummy Food DOG', info: 'Вкусный корм, собаки едят', price: 300,},
        ],
        birdFood: [
            { name: 'Dry Food BIRD', info: 'Сухой корм, птицы едят', price: 200,},
            { name: 'Yummy Food BIRD', info: 'Вкусный корм, птицы едят', price: 150,},
        ]
    }

    for (let key in categories) {
        categoriesProduct.append($('<div class="category">').text(key));
    }

    categoriesProduct.on('click', '.category', function () {
        product.empty();

        let assets = categories[$(this).text()];

        assets.forEach( item => {
            let assetsProduct = $('<div class="prod"></div>');
            assetsProduct.append(`<h1>${item.name}</h1>`);
            assetsProduct.append(`<p>${item.info}</p>`);
            assetsProduct.append(`<p>${item.price}</p>`);
            assetsProduct.append('<button class="buy">Купить</button>');

            product.append(assetsProduct);
        })
    })

    product.on('click', '.buy', function() {
        let form = $(`
            <div class="form">
                <input type="text" id="name" placeholder="ФИО"></input>

                <select id="city">
                    <option value="">Выберите город</option>
                    <option>Одесса</option>
                    <option>Каир</option>
                    <option>Нью-Йорк</option>
                    <option>Токио</option>
                </select>

                <select id="mail">
                    <option value="">Номер отделения почты</option>
                    <option>№1 отделение</option>
                    <option>№2 отделение</option>
                    <option>№3 отделение</option>
                </select>

                <label>
                    <input type="radio" name="pay" value="card">Банковская карта</input>
                </label>

                <label>
                    <input type="radio" name="pay" value="cash"> Наложеный платёж</input>
                </label>

                <input type="number" name="cound" placeholder="Количесто товара"></input>

                <textarea placeholder="Ваш комментарий к заказу" rows="1" cols="15"></textarea>

                <button id="submit">Оформить</button>
            </div>`);

        formProdyct.append(form);
    })

    formProdyct.on('click', '#submit', function () {

        let name = $('#name').val();
        let city = $('#city').val();
        let mail = $('#mail').val();

        if (!name || !city || !mail) {
            alert('Вы заполнили не все поля');
            return;
        }

        alert('Заказ оформлен!');
    });
});
