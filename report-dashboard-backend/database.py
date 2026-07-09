


from motor.motor_asyncio import AsyncIOMotorClient

# 1. Paste your MongoDB Atlas connection string directly here
MONGO_URI = "mongodb+srv://ssavindi660_db_user:SavindiPass123@cluster0.9wrkdnp.mongodb.net/?appName=Cluster0"

# 2. Create the async MongoDB client
client = AsyncIOMotorClient(MONGO_URI)

# 3. Select your database
database = client["weekly_report_db"]