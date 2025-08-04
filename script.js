       let calculation = '';
        document.getElementById('display').value = calculation;
        document.querySelectorAll('.numbers, .operaters').forEach(button => {
            button.addEventListener('click', () => {
                document.getElementById('display').value = calculation;
            });
        });

        document.querySelector('.Clear').addEventListener('click', () => {
            calculation = '';
            document.getElementById('display').value = calculation;
        });

        document.querySelector('.Delete').addEventListener('click', () => {
            calculation = calculation.slice(0, -1);
            document.getElementById('display').value = calculation;
        });

        document.querySelector('.equals').addEventListener('click', () => {
            try {
                document.getElementById('display').value = eval(calculation);
                calculation = document.getElementById('display').value;
            } catch (error) {
                document.getElementById('display').value = 'Error';
                calculation = '';
            }
       });
    