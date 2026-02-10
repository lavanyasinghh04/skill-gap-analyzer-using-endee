from endee import Endee, Precision

client = Endee()

client.create_index(
    name="skills",
    dimension=384,
    space_type="cosine",
    precision=Precision.INT8D
)

print("✅ Index 'skills' created successfully")
