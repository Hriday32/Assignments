import { model, Schema } from 'mongoose';
import { IProperty, IFavourite } from '../../shared/interfaces/common.interface';
import constants from '../../shared/constant/constants';

const propertySchema = new Schema<IProperty>({
  title: { type: String, required: false  },
  images: { type: [String], required: false  },
  description: { type: String, required: false  },
  price: { type: Number, required: false  },

  isActive: { type: Boolean, required: false  },
  createdBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  updatedBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
},
{
  timestamps: true,
}
);

const favSchema = new Schema<IFavourite>({
  property: { type: Schema.Types.ObjectId, ref: constants.DB.BANNER },
  user: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  createdBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  updatedBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
},
{
  timestamps: true,
}
);

export const FavouriteModel = model<IFavourite>(constants.DB.FAVOURITE, favSchema);
export const PropertyModel = model<IProperty>(constants.DB.PROPERTY, propertySchema);