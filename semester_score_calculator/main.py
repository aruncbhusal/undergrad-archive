from flask import Flask, render_template, redirect, url_for
from flask_bootstrap import Bootstrap5
from flask_wtf import FlaskForm
from flask_wtf.csrf import CSRFProtect
from wtforms import DecimalField, SubmitField
from wtforms.validators import DataRequired, NumberRange, ValidationError
from decimal import Decimal

app= Flask(__name__)
app.config['SECRET_KEY'] = '8BYkEfBA6O6donzWlSihBXox7C0sKR6b'
csrf = CSRFProtect(app)
Bootstrap5(app)

class MarkForm(FlaskForm):
    sem1 = DecimalField('Semester 1', validators=[NumberRange(min=0, max=1000)])
    sem2 = DecimalField('Semester 2', validators=[NumberRange(min=0, max=1000)])
    sem3 = DecimalField('Semester 3', validators=[NumberRange(min=0, max=1000)])
    sem4 = DecimalField('Semester 4', validators=[NumberRange(min=0, max=1000)])
    sem5 = DecimalField('Semester 5', validators=[NumberRange(min=0, max=1000)])
    sem6 = DecimalField('Semester 6', validators=[NumberRange(min=0, max=1000)])
    sem7 = DecimalField('Semester 7', validators=[NumberRange(min=0, max=1000)])
    sem8 = DecimalField('Semester 8', validators=[NumberRange(min=0, max=1000)])

    # Fields for semtotal1 - semtotal8
    semtotal1 = DecimalField('out of ', validators=[DataRequired(), NumberRange(min=0, max=1000)], default=775)
    semtotal2 = DecimalField('out of ', validators=[DataRequired(), NumberRange(min=0, max=1000)], default=725)
    semtotal3 = DecimalField('out of ', validators=[DataRequired(), NumberRange(min=0, max=1000)], default=700)
    semtotal4 = DecimalField('out of ', validators=[DataRequired(), NumberRange(min=0, max=1000)], default=775)
    semtotal5 = DecimalField('out of ', validators=[DataRequired(), NumberRange(min=0, max=1000)], default=775)
    semtotal6 = DecimalField('out of ', validators=[DataRequired(), NumberRange(min=0, max=1000)], default=825)
    semtotal7 = DecimalField('out of ', validators=[DataRequired(), NumberRange(min=0, max=1000)], default=775)
    semtotal8 = DecimalField('out of ', validators=[DataRequired(), NumberRange(min=0, max=1000)], default=675)
    
    targetperc = DecimalField('Target Percentage', validators=[DataRequired(), NumberRange(min=0, max=100)])

    # Submit button
    submit = SubmitField('Submit')

@app.route('/', methods= ["GET", "POST"])
def home():
    form = MarkForm()
    results = {}
    if form.validate_on_submit():
        print("Form data:", form.data)  # Print form data to console
        # ... (rest of your processing code)
        
        sem_marks1 = [form.sem1.data, form.sem2.data, form.sem3.data, form.sem4.data]
        sem_marks2 = [form.sem5.data, form.sem6.data, form.sem7.data, form.sem8.data]
        sem_totals1 = [form.semtotal1.data, form.semtotal2.data, form.semtotal3.data, form.semtotal4.data]
        sem_totals2 = [form.semtotal5.data, form.semtotal6.data, form.semtotal7.data, form.semtotal8.data]
        target_perc = form.targetperc.data

        # Calculate total obtained marks and total maximum marks
        weight1 = Decimal('0.4')
        weight2 = Decimal('0.6')
        total_obtained = sum(sem_marks1)*weight1 + sum(sem_marks2)*weight2
        total_max = sum(sem_totals1)*weight1 + sum(sem_totals2)*weight2

        # Calculate percentage obtained
        if total_max > 0:
            obtained_perc = (total_obtained / total_max) * 100
        else:
            obtained_perc = 0

        # Calculate the total required marks to meet the target percentage
        required_total = (target_perc / 100) * total_max

        # Calculate marks required in remaining semesters
        remaining_marks_needed = required_total - total_obtained
        remaining_semesters = len(sem_marks1) + len(sem_marks2) - sem_marks1.count(None) - sem_marks1.count(None)

        mark = form.sem1.data
        results = {
            'obtained_perc': round(obtained_perc, 2),
            'required_total': round(required_total, 2),
            'remaining_marks_needed': round(remaining_marks_needed, 2),
            'remaining_semesters': remaining_semesters
        }
        
        
        app.logger.debug('Results: %s', results)
    return render_template("index.html", form=form, results = results)

if __name__ == "__main__":
    app.run(debug=True)