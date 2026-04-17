import { model, Schema } from 'mongoose';
import { IBanner, IAboutUs, IContactus, INewsLetter } from '../../shared/interfaces/common.interface';
import constants from '../../shared/constant/constants';

const bannerSchema = new Schema<IBanner>({
  title: { type: String, required: false  },
  image: { type: String, required: false  },
  description: { type: String, required: false  },
  link: { type: String, required: false  },
  isActive: { type: Boolean, required: false  },
  createdBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  updatedBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
},
{
  timestamps: true,
}
);

const aboutUsSchema = new Schema<IAboutUs>({
  title: { type: String, required: true  },
  content: { type: String, required: true  },
  imageUrl: { type: String, required: false  },
  createdBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  updatedBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
},
{
  timestamps: true,
}
);

const returnPolicySchema = new Schema<IAboutUs>({
  category:{ type: String, required: true  },
  title: { type: String, required: true  },
  content: { type: String, required: true  },
  createdBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  updatedBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
},
{
  timestamps: true,
}
);

const newsletterSchema = new Schema<INewsLetter>({
  email: { type: String, required: true  },
  createdBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  updatedBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
},
{
  timestamps: true,
}
);

const contactUsSchema = new Schema<IContactus>({
  email: { type: String, required: true  },
  name: { type: String, required: true  },
  address: { type: String, required: true  },
  contact: { type: Number, required: true  },
  subject: { type: String, required: true  },
  message: { type: String, required: true  },

  createdBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  updatedBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
},
{
  timestamps: true,
}
);

export const AboutUsModel = model<IAboutUs>(constants.DB.ABOUTUS, aboutUsSchema);
export const ReturnPolicyModel = model<IAboutUs>(constants.DB.RETURNPOLICY, returnPolicySchema);
export const NewsletterModel = model<INewsLetter>(constants.DB.NEWSLETTER, newsletterSchema);
export const ContactUsModel = model<IContactus>(constants.DB.CONTACTUS, contactUsSchema);
export const BannerModel = model<IBanner>(constants.DB.BANNER, bannerSchema);