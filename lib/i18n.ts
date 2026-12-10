'use client'

import { useLanguage, type Language } from './language-context'
import * as payrollVi from './payroll-data'
import * as payrollEn from './payroll-data-en'
import * as siteVi from './site-data'
import * as siteEn from './site-data-en'

export function useSiteData() {
  const { lang } = useLanguage()
  if (lang === 'en') {
    return {
      contact: siteEn.contactEn,
      socials: siteVi.socials,
      services: siteEn.servicesEn,
      sidebarServices: siteEn.sidebarServicesEn,
      aboutMenu: siteEn.aboutMenuEn,
      reasons: siteEn.reasonsEn,
      clients: siteVi.clients,
      partnerLogosTop: siteVi.partnerLogosTop,
      partnerLogosBottom: siteVi.partnerLogosBottom,
      articles: siteEn.articlesEn,
      serviceMenu: siteEn.serviceMenuEn,
      navItems: siteEn.navItemsEn,
      staffingToc: siteEn.staffingTocEn,
      staffingHero: siteEn.staffingHeroEn,
      staffingReasons: siteEn.staffingReasonsEn,
      staffingModel: siteEn.staffingModelEn,
      staffingPackages: siteEn.staffingPackagesEn,
      staffingAdvantages: siteEn.staffingAdvantagesEn,
      staffingRoles: siteEn.staffingRolesEn,
      staffingCommitment: siteEn.staffingCommitmentEn,
      recruitmentToc: siteEn.recruitmentTocEn,
      recruitmentHero: siteEn.recruitmentHeroEn,
      recruitmentAdvantages: siteEn.recruitmentAdvantagesEn,
      recruitmentChallenges: siteEn.recruitmentChallengesEn,
      recruitmentOverviewNote: siteEn.recruitmentOverviewNoteEn,
      recruitmentPackages: siteEn.recruitmentPackagesEn,
      recruitmentSteps: siteEn.recruitmentStepsEn,
      recruitmentCommitment: siteEn.recruitmentCommitmentEn,
      consultingToc: siteEn.consultingTocEn,
      consultingHero: siteEn.consultingHeroEn,
      consultingReasons: siteEn.consultingReasonsEn,
      consultingOverviewNote: siteEn.consultingOverviewNoteEn,
      consultingPackages: siteEn.consultingPackagesEn,
      consultingBenefits: siteEn.consultingBenefitsEn,
      consultingSteps: siteEn.consultingStepsEn,
      consultingCommitment: siteEn.consultingCommitmentEn,
      researchToc: siteEn.researchTocEn,
      researchHero: siteEn.researchHeroEn,
      researchPackages: siteEn.researchPackagesEn,
      researchBenefits: siteEn.researchBenefitsEn,
      researchMethods: siteEn.researchMethodsEn,
      researchSteps: siteEn.researchStepsEn,
      researchCommitment: siteEn.researchCommitmentEn,
    }
  }
  return siteVi
}

export function usePayrollData() {
  const { lang } = useLanguage()
  if (lang === 'en') {
    return {
      payrollHero: payrollVi.payrollHero,
      payrollToc: payrollEn.payrollTocEn,
      payrollPackages: payrollEn.payrollPackagesEn,
      payrollBenefits: payrollEn.payrollBenefitsEn,
      payrollAudiences: payrollEn.payrollAudiencesEn,
      payrollSteps: payrollEn.payrollStepsEn,
      monthlyCycle: payrollEn.monthlyCycleEn,
      relatedArticles: payrollEn.relatedArticlesEn,
    }
  }
  return payrollVi
}

export const uiText: Record<
  Language,
  {
    header: {
      langLabel: string
      mainNavLabel: string
      mobileNavLabel: string
      openMenu: string
      closeMenu: string
      contactCta: string
      mobileContact: string
      callPrefix: string
      unsureService: string
      allServices: string
    }
    footer: {
      companyName: string
      servicesTitle: string
      aboutTitle: string
      connectTitle: string
      memberOf: string
      aboutLinks: { label: string; href: string }[]
    }
    hero: {
      badge: string
      slides: {
        titleStart: string
        titleHighlight: string
        description: string
      }[]
      primaryCta: string
      secondaryCta: string
      highlights: string[]
      imageAlt: string
      cardTag: string
      cardTitle: string
    }
    clients: {
      title: string
    }
    servicesSection: {
      eyebrow: string
      title: string
      description: string
      productBadge: string
      tryFree: string
      learnMore: string
    }
    whyUs: {
      eyebrow: string
      title: string
      description: string
    }
    careers: {
      imageAlt: string
      eyebrow: string
      title: string
      p1: string
      p2: string
      findJob: string
      sendCv: string
    }
    news: {
      eyebrow: string
      title: string
      description: string
      readMore: string
      viewAll: string
    }
    contactCta: {
      title: string
      description: string
      button: string
      emailSubject: string
    }
    floatingCall: {
      buttonLabel: string
      openAriaLabel: string
      closeAriaLabel: string
      backToTopAria: string
      hotlinePrefix: string
      hotlineAria: string
      zaloLabel: string
      zaloAria: string
    }
    serviceCommon: {
      home: string
      services: string
      breadcrumbAria: string
      tocTitle: string
      ctaFallbackTitle: string
      ctaDescription: string
      ctaEmailSubjectDefault: string
      ctaButton: string
      otherServices: string
      consultation: string
      watchVideo: string
    }
    payrollHeroText: {
      breadcrumbLabel: string
      eyebrow: string
      title: string
      description: string
      assurances: string[]
      imageAlt: string
      badgeValue: string
      badgeUnit: string
      badgeEyebrow: string
      badgeTitle: string
    }
    payrollSections: {
      packagesEyebrow: string
      packagesTitle: string
      packagesDescription: string
      customTitle: string
      customDescription: string
      customCta: string
      benefitsEyebrow: string
      benefitsTitle: string
      benefitsDescription: string
      audienceEyebrow: string
      audienceTitle: string
      audienceDescription: string
      processEyebrow: string
      processTitle: string
      processDescription: string
      cycleTitle: string
      cycleSubtitle: string
      dayPrefix: string
      articlesEyebrow: string
      articlesTitle: string
      articlesDescription: string
      readArticle: string
    }
    staffingSections: {
      overviewEyebrow: string
      overviewTitle: string
      overviewDescription: string
      packagesEyebrow: string
      packagesTitle: string
      packagesDescription: string
      customTitle: string
      customDescription: string
      customCta: string
      advantagesEyebrow: string
      advantagesTitle: string
      advantagesDescription: string
      rolesEyebrow: string
      rolesTitle: string
      rolesDescription: string
    }
    recruitmentSections: {
      advantagesEyebrow: string
      advantagesTitle: string
      advantagesDescription: string
      challengesEyebrow: string
      challengesTitle: string
      challengesDescription: string
      packagesEyebrow: string
      packagesTitle: string
      packagesDescription: string
      customTitle: string
      customDescription: string
      customCta: string
      processEyebrow: string
      processTitle: string
      processDescription: string
    }
    consultingSections: {
      reasonsEyebrow: string
      reasonsTitle: string
      reasonsDescription: string
      packagesEyebrow: string
      packagesTitle: string
      packagesDescription: string
      customTitle: string
      customDescription: string
      customCta: string
      benefitsEyebrow: string
      benefitsTitle: string
      benefitsDescription: string
    }
    researchSections: {
      methodsEyebrow: string
      methodsTitle: string
      methodsDescription: string
    }
  }
> = {
  vi: {
    header: {
      langLabel: 'Ngôn ngữ',
      mainNavLabel: 'Điều hướng chính',
      mobileNavLabel: 'Điều hướng di động',
      openMenu: 'Mở menu',
      closeMenu: 'Đóng menu',
      contactCta: 'Liên hệ tư vấn',
      mobileContact: 'Liên hệ',
      callPrefix: 'Gọi',
      unsureService: 'Chưa chắc dịch vụ nào phù hợp?',
      allServices: 'Tất cả dịch vụ',
    },
    footer: {
      companyName: 'Công ty Cổ phần Nguồn lực MP (MPHR)',
      servicesTitle: 'Dịch vụ',
      aboutTitle: 'Về chúng tôi',
      connectTitle: 'Kết nối',
      memberOf: 'Thành viên của',
      aboutLinks: [
        { label: 'Giới thiệu', href: '/gioi-thieu' },
        { label: 'Lý do chọn MPHR', href: '/ly-do-chon-mphr' },
        { label: 'Khách hàng', href: '/khach-hang' },
        { label: 'Tuyển dụng', href: '/tuyen-dung' },
        { label: 'Blog nhân sự', href: '/blog-nhan-su' },
        { label: 'Liên hệ', href: '#lien-he' },
      ],
    },
    hero: {
      badge: 'Giải pháp nhân sự toàn diện cho doanh nghiệp',
      slides: [
        {
          titleStart: 'Bứt phá nhân sự.',
          titleHighlight: 'Tập trung vào giá trị cốt lõi.',
          description:
            'MPHR đồng hành cùng doanh nghiệp từ tuyển dụng, quản lý đến vận hành nguồn lực — giúp bộ máy linh hoạt hơn, chi phí tối ưu hơn để bạn tập trung phát triển hoạt động kinh doanh chính.',
        },
        {
          titleStart: 'Giải pháp toàn diện.',
          titleHighlight: 'Tối ưu chi phí, nâng tầm năng suất.',
          description:
            'Chuẩn hóa quy trình vận hành nhân sự giúp doanh nghiệp tiết kiệm thời gian, giảm thiểu rủi ro pháp lý và tăng cường tính chuyên môn hóa cho từng bộ phận trọng yếu.',
        },
        {
          titleStart: 'Tuyển dụng thần tốc.',
          titleHighlight: 'Kết nối đúng người, đúng thời điểm.',
          description:
            'Khai thác mạng lưới ứng viên phủ rộng cùng hệ thống tuyển dụng đa kênh hiện đại, đáp ứng nhanh chóng và kịp thời mọi nhu cầu bổ sung nhân sự chất lượng cao.',
        },
        {
          titleStart: 'Đồng hành tin cậy.',
          titleHighlight: 'Gắn kết doanh nghiệp và nhân tài.',
          description:
            'Kiến tạo cầu nối bền vững giữa doanh nghiệp, người lao động, ứng viên và xã hội — cam kết đồng hành lâu dài vì sự phát triển thịnh vượng chung.',
        },
      ],
      primaryCta: 'Nhận tư vấn miễn phí',
      secondaryCta: 'Khám phá dịch vụ',
      highlights: [
        'Tuân thủ đầy đủ pháp luật lao động',
        'Văn phòng tại Hà Nội & TP. Hồ Chí Minh',
        'Thành viên của MP Group',
      ],
      imageAlt: 'Đội ngũ chuyên viên nhân sự MPHR làm việc tại văn phòng',
      cardTag: 'Phần mềm mới',
      cardTitle: 'Dùng thử miễn phí HRM360',
    },
    clients: {
      title: 'Khách hàng & đối tác tin tưởng đồng hành cùng MPHR',
    },
    servicesSection: {
      eyebrow: 'Dịch vụ',
      title: 'Giải pháp nhân sự cho mọi giai đoạn tăng trưởng',
      description:
        'Từ cung ứng lao động, vận hành tiền lương đến công nghệ quản trị — MPHR cung cấp hệ sinh thái dịch vụ giúp doanh nghiệp vận hành bộ máy gọn nhẹ và hiệu quả.',
      productBadge: 'Sản phẩm',
      tryFree: 'Dùng thử miễn phí',
      learnMore: 'Tìm hiểu thêm',
    },
    whyUs: {
      eyebrow: 'Vì sao chọn MPHR',
      title: 'Đối tác nhân sự đáng tin cậy của doanh nghiệp',
      description:
        'Là thành viên của MP Group — đơn vị hàng đầu Việt Nam về Contact Center, BPO và ITO — MPHR kế thừa năng lực vận hành quy mô lớn.',
    },
    careers: {
      imageAlt: 'Ứng viên bắt tay chuyên viên tuyển dụng sau buổi phỏng vấn',
      eyebrow: 'Cơ hội việc làm',
      title: 'Kết nối ứng viên với các tập đoàn và doanh nghiệp hàng đầu',
      p1: 'Hàng ngàn cơ hội việc làm tại các công ty lớn, tập đoàn đa quốc gia được MPHR cập nhật mỗi ngày — cùng chế độ đãi ngộ chất lượng dành cho những ứng viên sáng giá nhất.',
      p2: 'Công ty Cổ phần Nguồn lực MP là nhà cung cấp dịch vụ chuyên nghiệp và giàu kinh nghiệm về giải pháp nhân sự, thành viên của MP Group.',
      findJob: 'Tìm việc ngay',
      sendCv: 'Gửi CV của bạn',
    },
    news: {
      eyebrow: 'Tin tức & Blog nhân sự',
      title: 'Góc nhìn chuyên gia về quản trị nhân sự',
      description:
        'Cập nhật xu hướng, kinh nghiệm thực tiễn và giải pháp công nghệ cho bộ phận nhân sự.',
      readMore: 'Đọc tiếp',
      viewAll: 'Xem tất cả bài viết',
    },
    contactCta: {
      title: 'Sẵn sàng tối ưu nguồn lực cho doanh nghiệp của bạn?',
      description:
        'Chia sẻ nhu cầu của bạn — chuyên gia MPHR sẽ liên hệ trong vòng 24 giờ làm việc để đề xuất giải pháp phù hợp.',
      button: 'Gửi yêu cầu tư vấn',
      emailSubject: 'Yêu cầu tư vấn dịch vụ nhân sự',
    },
    floatingCall: {
      buttonLabel: 'Gọi ngay!',
      openAriaLabel: 'Mở menu liên hệ nhanh',
      closeAriaLabel: 'Đóng menu liên hệ nhanh',
      backToTopAria: 'Lên đầu trang',
      hotlinePrefix: 'Hotline:',
      hotlineAria: 'Gọi hotline',
      zaloLabel: 'Zalo CSKH',
      zaloAria: 'Chat Zalo CSKH (mở trong tab mới)',
    },
    serviceCommon: {
      home: 'Trang chủ',
      services: 'Dịch vụ',
      breadcrumbAria: 'Đường dẫn điều hướng',
      tocTitle: 'Nội dung trang',
      ctaFallbackTitle: 'Nhận tư vấn gói dịch vụ phù hợp',
      ctaDescription:
        'Chuyên gia MPHR phản hồi trong 24 giờ với phương án triển khai cụ thể cho quy mô doanh nghiệp của bạn.',
      ctaEmailSubjectDefault: 'Tư vấn dịch vụ nhân sự MPHR',
      ctaButton: 'Yêu cầu tư vấn',
      otherServices: 'Dịch vụ khác',
      consultation: 'Nhận tư vấn miễn phí',
      watchVideo: 'Xem video giới thiệu',
    },
    payrollHeroText: {
      breadcrumbLabel: 'Quản lý & chi hộ tiền lương',
      eyebrow: 'Payroll Outsourcing',
      title: 'Quản lý & chi hộ tiền lương, chính sách nhân sự trọn gói',
      description:
        'Giải pháp uỷ thác trả lương chuyên nghiệp cho doanh nghiệp: đảm nhận trọn vẹn hợp đồng lao động, tính và chi trả lương, bảo hiểm xã hội và thuế TNCN — nhanh chóng, chính xác và bảo mật tuyệt đối.',
      assurances: [
        'Phản hồi trong 24 giờ',
        'Tuân thủ pháp luật lao động',
        'Bảo mật thông tin tuyệt đối',
      ],
      imageAlt:
        'Đội ngũ chuyên viên tính lương và tư vấn nhân sự MPHR tại văn phòng',
      badgeValue: '1–10',
      badgeUnit: 'hằng tháng',
      badgeEyebrow: 'Chu kỳ chuẩn',
      badgeTitle: 'Từ chấm công đến chi lương',
    },
    payrollSections: {
      packagesEyebrow: 'Các gói dịch vụ',
      packagesTitle: 'Các gói dịch vụ tính và chi hộ tiền lương của MPHR',
      packagesDescription:
        'Lựa chọn từng hạng mục hoặc sử dụng trọn gói — thiết kế linh hoạt theo quy mô nhân sự và ngân sách doanh nghiệp.',
      customTitle: 'Gói tuỳ chỉnh theo nhu cầu doanh nghiệp',
      customDescription:
        'Chưa chắc gói nào phù hợp? MPHR xây dựng phương án riêng theo từng ngành nghề và quy mô.',
      customCta: 'Nhận tư vấn gói riêng',
      benefitsEyebrow: 'Giá trị mang lại',
      benefitsTitle: 'Khách hàng nhận được gì khi chọn MPHR?',
      benefitsDescription:
        'Không chỉ xử lý bảng lương đúng hạn, MPHR giúp doanh nghiệp kiểm soát rủi ro pháp lý và giải phóng nguồn lực quản trị.',
      audienceEyebrow: 'Đối tượng phù hợp',
      audienceTitle: 'Doanh nghiệp nào nên sử dụng dịch vụ Payroll?',
      audienceDescription:
        'Từ startup tinh gọn đến tập đoàn quy mô lớn hay doanh nghiệp FDI mới vào Việt Nam — dịch vụ uỷ thác tiền lương giúp bộ máy vận hành hiệu quả ngay lập tức.',
      processEyebrow: 'Quy trình triển khai',
      processTitle: 'Quy trình sử dụng dịch vụ uỷ thác trả lương',
      processDescription:
        'Sáu bước minh bạch từ tiếp nhận yêu cầu đến kích hoạt dịch vụ, kèm chu kỳ vận hành chuẩn từ ngày 1 đến ngày 10 hằng tháng.',
      cycleTitle: 'Chu kỳ thực hiện hằng tháng',
      cycleSubtitle: 'Từ ngày 1 đến ngày 10',
      dayPrefix: 'Ngày',
      articlesEyebrow: 'Kiến thức tiền lương',
      articlesTitle: 'Bài viết nên đọc',
      articlesDescription:
        'Tổng hợp kiến thức thực tiễn về quản trị tiền lương, thuế TNCN và chính sách lao động.',
      readArticle: 'Đọc bài viết',
    },
    staffingSections: {
      overviewEyebrow: 'Tổng quan dịch vụ',
      overviewTitle: 'Khi nào doanh nghiệp nên sử dụng dịch vụ cho thuê nhân lực?',
      overviewDescription:
        'Dịch vụ cung ứng nhân sự thuê ngoài giúp doanh nghiệp tháo gỡ ngay bài toán thiếu hụt nguồn lực, biến chi phí nhân sự cố định thành chi phí vận hành linh hoạt.',
      packagesEyebrow: 'Loại hình cung ứng',
      packagesTitle: 'Các gói dịch vụ cho thuê nhân lực của MPHR',
      packagesDescription:
        'Từ lao động phổ thông số lượng lớn, nhân sự thời vụ đến đội ngũ quản lý và điều hành cấp cao — giải pháp may đo theo kế hoạch nhân sự của doanh nghiệp.',
      customTitle: 'Gói nhân sự thiết kế riêng theo ngành nghề',
      customDescription:
        'Doanh nghiệp cần số lượng lớn trong thời gian ngắn hoặc yêu cầu chuyên môn đặc thù? MPHR đề xuất phương án riêng trong 24 giờ.',
      customCta: 'Nhận phương án nhân sự',
      advantagesEyebrow: 'Lợi thế nổi bật',
      advantagesTitle: 'Vì sao doanh nghiệp tin chọn dịch vụ cho thuê nhân lực MPHR?',
      advantagesDescription:
        'Kết hợp năng lực tuyển dụng sâu rộng, quy trình quản trị chuẩn hoá và am hiểu pháp luật lao động Việt Nam.',
      rolesEyebrow: 'Nhân sự tiêu biểu',
      rolesTitle: 'Các vị trí nhân sự đang cung ứng sẵn sàng',
      rolesDescription:
        'Ứng viên được tuyển chọn kỹ lưỡng, đào tạo tác phong chuyên nghiệp và kiểm tra năng lực thực tế trước khi bàn giao.',
    },
    recruitmentSections: {
      advantagesEyebrow: 'Thế mạnh khác biệt',
      advantagesTitle: 'Tại sao chọn dịch vụ tuyển dụng nhân sự của MPHR?',
      advantagesDescription:
        'Sự kết hợp giữa kinh nghiệm 19 năm BPO, kho dữ liệu ứng viên đa ngành và quy trình sàng lọc chuyên nghiệp giúp doanh nghiệp tuyển đúng người ngay từ vòng đầu.',
      challengesEyebrow: 'Thực trạng doanh nghiệp',
      challengesTitle: 'Khó khăn khi doanh nghiệp tự tuyển dụng nội bộ',
      challengesDescription:
        'Tự vận hành toàn bộ quy trình tuyển dụng thường phát sinh chi phí ẩn lớn, mất nhiều thời gian sàng lọc nhưng vẫn khó tiếp cận nhân sự phù hợp.',
      packagesEyebrow: 'Dịch vụ tuyển dụng',
      packagesTitle: 'Các gói dịch vụ tuyển dụng nhân sự của MPHR',
      packagesDescription:
        'Linh hoạt từ tuyển dụng lao động phổ thông số lượng lớn, săn tìm nhân sự cấp cao đến thuê ngoài toàn bộ quy trình RPO.',
      customTitle: 'Giải pháp tuyển dụng thiết kế riêng theo chiến dịch',
      customDescription:
        'Doanh nghiệp đang mở rộng nhà máy, chi nhánh hoặc cần tìm gấp nhân sự chủ chốt? MPHR đề xuất lộ trình và chi phí minh bạch trong 24 giờ.',
      customCta: 'Nhận báo giá tuyển dụng',
      processEyebrow: 'Quy trình chuẩn hoá',
      processTitle: 'Quy trình cung ứng dịch vụ tuyển dụng 9 bước',
      processDescription:
        'Minh bạch từ tiếp nhận yêu cầu, phản hồi phương án trong 24 giờ, bàn giao hồ sơ đạt chuẩn trong 7–21 ngày đến bảo hành ứng viên.',
    },
    consultingSections: {
      reasonsEyebrow: 'Lý do chọn MPHR',
      reasonsTitle: 'Lý do nên lựa chọn dịch vụ tư vấn giải pháp nhân sự MPHR',
      reasonsDescription:
        'Giải pháp thực tiễn, tối ưu chi phí và luôn đồng hành cùng doanh nghiệp từ khâu khảo sát đến hỗ trợ sau hợp đồng.',
      packagesEyebrow: 'Phạm vi tư vấn',
      packagesTitle: 'Các giải pháp tư vấn nhân sự của MPHR',
      packagesDescription:
        'Bao quát từ hoạch định định biên, chuẩn hoá chính sách đãi ngộ đến tư vấn pháp lý lao động, bảo hiểm và văn phòng đại diện cho doanh nghiệp FDI.',
      customTitle: 'Gói tư vấn may đo theo giai đoạn phát triển',
      customDescription:
        'MPHR khảo sát trực tiếp hiện trạng doanh nghiệp để đề xuất lộ trình cải tổ nhân sự phù hợp nhất với ngân sách và mục tiêu kinh doanh.',
      customCta: 'Đặt lịch khảo sát',
      benefitsEyebrow: 'Hiệu quả thực tiễn',
      benefitsTitle: 'Doanh nghiệp nhận được gì từ giải pháp tư vấn của MPHR?',
      benefitsDescription:
        'Chuẩn hoá hệ thống quản trị nhân sự toàn diện giúp gia tăng năng suất, giữ chân nhân tài và tiết kiệm nguồn lực điều hành.',
    },
    researchSections: {
      methodsEyebrow: 'Phương thức triển khai',
      methodsTitle: '5 phương thức khảo sát hiện đại của MPHR',
      methodsDescription:
        'Kết hợp linh hoạt giữa phỏng vấn qua điện thoại, khảo sát trực tuyến bảo mật OTP, phỏng vấn hiện trường, Mystery Shopper và khai thác dữ liệu thị trường.',
    },
  },
  en: {
    header: {
      langLabel: 'Language',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      contactCta: 'Get Consultation',
      mobileContact: 'Contact',
      callPrefix: 'Call',
      unsureService: 'Not sure which service fits best?',
      allServices: 'All services',
    },
    footer: {
      companyName: 'MP Human Resources JSC (MPHR)',
      servicesTitle: 'Services',
      aboutTitle: 'About Us',
      connectTitle: 'Connect',
      memberOf: 'A member of',
      aboutLinks: [
        { label: 'About MPHR', href: '/gioi-thieu' },
        { label: 'Why Choose MPHR', href: '/ly-do-chon-mphr' },
        { label: 'Clients', href: '/khach-hang' },
        { label: 'Careers', href: '/tuyen-dung' },
        { label: 'HR Blog', href: '/blog-nhan-su' },
        { label: 'Contact', href: '#lien-he' },
      ],
    },
    hero: {
      badge: 'Comprehensive HR solutions for enterprises',
      slides: [
        {
          titleStart: 'Elevate Your Workforce.',
          titleHighlight: 'Focus on Core Value.',
          description:
            'MPHR partners with your business from recruitment and HR administration to workforce operations — making your organization more agile and cost-effective so you can focus on core growth.',
        },
        {
          titleStart: 'Comprehensive Solutions.',
          titleHighlight: 'Optimize Costs, Boost Productivity.',
          description:
            'Standardize HR operations to help your enterprise save time, minimize legal risks, and strengthen specialization across every core department.',
        },
        {
          titleStart: 'Rapid Recruitment.',
          titleHighlight: 'Right Talent, Right Time.',
          description:
            'Leverage our extensive candidate network and modern multi-channel recruitment system to swiftly fulfill every demand for high-quality talent.',
        },
        {
          titleStart: 'Trusted Partnership.',
          titleHighlight: 'Connecting Businesses and Talent.',
          description:
            'Building a sustainable bridge between enterprises, employees, candidates, and society — committed to long-term partnership for shared prosperity.',
        },
      ],
      primaryCta: 'Get Free Consultation',
      secondaryCta: 'Explore Services',
      highlights: [
        'Full labor law compliance',
        'Offices in Hanoi & Ho Chi Minh City',
        'Member of MP Group',
      ],
      imageAlt: 'MPHR HR specialists collaborating in the office',
      cardTag: 'New Software',
      cardTitle: 'Try HRM360 for Free',
    },
    clients: {
      title: 'Clients & partners trusting MPHR',
    },
    servicesSection: {
      eyebrow: 'Services',
      title: 'HR solutions for every stage of growth',
      description:
        'From staffing and payroll operations to HR management technology — MPHR delivers an integrated service ecosystem to keep your organization lean and effective.',
      productBadge: 'Product',
      tryFree: 'Try for free',
      learnMore: 'Learn more',
    },
    whyUs: {
      eyebrow: 'Why Choose MPHR',
      title: 'Your trusted enterprise HR partner',
      description:
        'As a member of MP Group — Vietnam’s leader in Contact Center, BPO, and ITO — MPHR inherits proven large-scale operational excellence.',
    },
    careers: {
      imageAlt: 'Candidate shaking hands with a recruiter after an interview',
      eyebrow: 'Career Opportunities',
      title: 'Connecting talent with leading corporations and enterprises',
      p1: 'Thousands of job opportunities at major enterprises and multinational corporations are updated daily by MPHR — with competitive compensation packages for top candidates.',
      p2: 'MP Human Resources JSC is an experienced, professional HR solutions provider and a proud member of MP Group.',
      findJob: 'Find Jobs Now',
      sendCv: 'Submit Your CV',
    },
    news: {
      eyebrow: 'News & HR Blog',
      title: 'Expert insights on human resource management',
      description:
        'Stay updated on HR trends, practical playbooks, and technology solutions for modern people teams.',
      readMore: 'Read more',
      viewAll: 'View all articles',
    },
    contactCta: {
      title: 'Ready to optimize your workforce?',
      description:
        'Share your requirements — an MPHR specialist will reach out within 24 business hours with a tailored proposal.',
      button: 'Request Consultation',
      emailSubject: 'HR Services Consultation Request',
    },
    floatingCall: {
      buttonLabel: 'Contact now',
      openAriaLabel: 'Open quick contact menu',
      closeAriaLabel: 'Close quick contact menu',
      backToTopAria: 'Back to top',
      hotlinePrefix: 'Hotline:',
      hotlineAria: 'Call hotline',
      zaloLabel: 'Zalo Support',
      zaloAria: 'Chat on Zalo Support (opens in a new tab)',
    },
    serviceCommon: {
      home: 'Home',
      services: 'Services',
      breadcrumbAria: 'Breadcrumb',
      tocTitle: 'On this page',
      ctaFallbackTitle: 'Get a tailored service proposal',
      ctaDescription:
        'MPHR specialists respond within 24 hours with a concrete implementation plan sized for your organization.',
      ctaEmailSubjectDefault: 'MPHR HR Service Consultation',
      ctaButton: 'Request Consultation',
      otherServices: 'Other services',
      consultation: 'Get Free Consultation',
      watchVideo: 'Watch intro video',
    },
    payrollHeroText: {
      breadcrumbLabel: 'Payroll Management & Disbursement',
      eyebrow: 'Payroll Outsourcing',
      title: 'End-to-end payroll management, disbursement & HR policy administration',
      description:
        'Professional payroll outsourcing for enterprises: handling labor contracts, salary calculation & disbursement, social insurance, and PIT — fast, accurate, and strictly confidential.',
      assurances: [
        'Response within 24 hours',
        'Full labor law compliance',
        'Strict data confidentiality',
      ],
      imageAlt: 'MPHR payroll and HR advisory specialists at the office',
      badgeValue: '1st–10th',
      badgeUnit: 'monthly',
      badgeEyebrow: 'Standard cycle',
      badgeTitle: 'From timesheets to payday',
    },
    payrollSections: {
      packagesEyebrow: 'Service Packages',
      packagesTitle: 'MPHR Payroll & Disbursement Service Packages',
      packagesDescription:
        'Choose individual modules or an end-to-end bundle — flexibly tailored to your headcount and budget.',
      customTitle: 'Custom package for your business',
      customDescription:
        'Not sure which package fits best? MPHR builds a bespoke plan for your industry and headcount.',
      customCta: 'Get Custom Quote',
      benefitsEyebrow: 'Value Delivered',
      benefitsTitle: 'What do clients gain with MPHR?',
      benefitsDescription:
        'Beyond on-time payroll processing, MPHR helps you mitigate legal risks and free up internal management capacity.',
      audienceEyebrow: 'Ideal For',
      audienceTitle: 'Which businesses should use Payroll services?',
      audienceDescription:
        'From lean startups to large corporations and new FDI entrants in Vietnam — payroll outsourcing keeps operations running smoothly from day one.',
      processEyebrow: 'Implementation Process',
      processTitle: 'Payroll Outsourcing Onboarding & Execution',
      processDescription:
        'Six transparent steps from initial inquiry to service activation, paired with a standard monthly cycle from the 1st to the 10th.',
      cycleTitle: 'Monthly execution cycle',
      cycleSubtitle: 'From day 1 to day 10',
      dayPrefix: 'Day',
      articlesEyebrow: 'Payroll Insights',
      articlesTitle: 'Recommended Articles',
      articlesDescription:
        'Practical guides on payroll administration, personal income tax, and Vietnam labor policies.',
      readArticle: 'Read article',
    },
    staffingSections: {
      overviewEyebrow: 'Service Overview',
      overviewTitle: 'When should a business use staffing & labor outsourcing?',
      overviewDescription:
        'Outsourced staffing resolves immediate workforce shortages and converts fixed payroll overhead into flexible operating costs.',
      packagesEyebrow: 'Service Types',
      packagesTitle: 'MPHR Staffing & Labor Outsourcing Packages',
      packagesDescription:
        'From high-volume general labor and seasonal staff to senior managers and supervisors — tailored to your workforce plan.',
      customTitle: 'Industry-specific custom staffing packages',
      customDescription:
        'Need high headcount on short notice or specialized skill sets? MPHR delivers a custom proposal within 24 hours.',
      customCta: 'Get Staffing Plan',
      advantagesEyebrow: 'Key Advantages',
      advantagesTitle: 'Why do enterprises trust MPHR staffing services?',
      advantagesDescription:
        'Combining deep recruitment reach, standardized HR governance, and thorough expertise in Vietnamese labor law.',
      rolesEyebrow: 'Featured Roles',
      rolesTitle: 'Ready-to-deploy personnel categories',
      rolesDescription:
        'Candidates are carefully vetted, trained in professional conduct, and skill-tested prior to deployment.',
    },
    recruitmentSections: {
      advantagesEyebrow: 'Competitive Edge',
      advantagesTitle: 'Why choose MPHR Recruitment Outsourcing?',
      advantagesDescription:
        'Combining 19 years of BPO heritage, a multi-industry candidate database, and rigorous multi-stage screening to help you hire right the first time.',
      challengesEyebrow: 'Common Bottlenecks',
      challengesTitle: 'Challenges of in-house recruitment',
      challengesDescription:
        'Running the entire hiring funnel internally often creates hidden costs and screening overload without guaranteeing candidate quality.',
      packagesEyebrow: 'Recruitment Services',
      packagesTitle: 'MPHR Recruitment Service Packages',
      packagesDescription:
        'Flexible solutions from high-volume general hiring and executive search to full Recruitment Process Outsourcing (RPO).',
      customTitle: 'Campaign-based custom recruitment solutions',
      customDescription:
        'Launching a new plant, branch, or urgently hiring key leaders? MPHR delivers a transparent roadmap and quote within 24 hours.',
      customCta: 'Get Recruitment Quote',
      processEyebrow: 'Standardized Workflow',
      processTitle: '9-Step Recruitment Delivery Process',
      processDescription:
        'Transparent execution from intake and 24-hour proposal response to 7–21 day shortlist delivery and post-hire guarantee.',
    },
    consultingSections: {
      reasonsEyebrow: 'Why Choose MPHR',
      reasonsTitle: 'Why partner with MPHR HR Solutions Consulting',
      reasonsDescription:
        'Practical, cost-effective advisory with dedicated support from initial diagnostic through post-contract care.',
      packagesEyebrow: 'Consulting Scope',
      packagesTitle: 'MPHR HR Consulting Solutions',
      packagesDescription:
        'Covering workforce sizing, compensation standardization, labor law & tax compliance, and representative office setup for FDI firms.',
      customTitle: 'Tailored advisory for your growth stage',
      customDescription:
        'MPHR conducts an on-site or online diagnostic to design an HR transformation roadmap aligned with your budget and goals.',
      customCta: 'Book Diagnostic',
      benefitsEyebrow: 'Practical Impact',
      benefitsTitle: 'What does your business gain from MPHR consulting?',
      benefitsDescription:
        'Comprehensive HR system standardization boosts productivity, strengthens talent retention, and saves management effort.',
    },
    researchSections: {
      methodsEyebrow: 'Methodologies',
      methodsTitle: '5 Modern Research Methodologies at MPHR',
      methodsDescription:
        'Flexibly combining CATI phone interviews, OTP-secured online surveys, on-site fieldwork, Mystery Shopper audits, and market data mining.',
    },
  },
}
