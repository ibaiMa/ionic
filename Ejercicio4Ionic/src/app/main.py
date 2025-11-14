class PhotoCreate(BaseModel):
    izena: str
    photo_base64: str
    photo_name: str
    photo_geo: str

class PhotoOut(BaseModel):
    id: int
    izena: str
    photo_base64: str
    photo_name: str
    photo_geo: str

class Config:
    orm_mode = True