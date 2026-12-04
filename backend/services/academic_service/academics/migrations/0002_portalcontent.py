from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("academics", "0001_initial")]
    operations = [migrations.CreateModel(name="PortalContent", fields=[("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")), ("data", models.JSONField(blank=True, default=dict)), ("updated_at", models.DateTimeField(auto_now=True))])]
